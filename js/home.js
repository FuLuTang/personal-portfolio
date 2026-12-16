/* Home page behaviour:
   - the "What are you looking for?" picker: shows the skills panel, stats and
     projects for one focus. Without a choice the page opens on "all", so the
     skills and projects are always there. A choice goes into the URL (?focus=ai),
     so a link can open the page already focused, e.g. in an application email,
     and into sessionStorage, so coming back from a detail page keeps it.
   - scroll effects: reveal-on-scroll, reading progress bar, hero parallax.
   - "large title": the hero name shrinks into the top-left corner of the bar
     while the page scrolls, and grows back at the top (iOS style).
   - scroll intent for small scrollable lists ([data-scroll-intent]).
   - tech icons on the skill pills (same sprite as the marquee).
   All motion is skipped when the visitor prefers reduced motion. */
(() => {
    'use strict';

    const FOCUSES = ['all', 'fullstack', 'ai', 'xr'];
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- reveal on scroll ----------
       An element fades in once its top is less than 15% of a screen below the
       viewport, i.e. just before it scrolls into view, so a fast scroll does not
       show half-transparent blocks. Anything already above that line (scrolled
       past, or jumped over with a nav link) is shown at once. Checked on every
       animation frame while scrolling: a fast fling can skip an element entirely,
       which an IntersectionObserver would never report. */
    const pending = new Set();
    let revealTick = false;
    // fromScroll: an element that is already well inside the viewport by the time
    // it is checked was skipped over by a fast scroll; it appears at once, no fade
    function reveal(fromScroll = false) {
        revealTick = false;
        const line = innerHeight * 1.15;
        const inside = innerHeight * 0.85;
        pending.forEach((el) => {
            const top = el.getBoundingClientRect().top;
            if (top >= line) return;
            if (fromScroll && top < inside) {
                el.classList.add('is-instant');   // removed again once painted, so hover keeps its transition
                requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-instant')));
            }
            el.classList.add('is-in');
            pending.delete(el);
        });
    }
    function watch(root = document) {
        const items = root.querySelectorAll('[data-reveal]:not(.is-in)');
        if (still) { items.forEach((el) => el.classList.add('is-in')); return; }
        items.forEach((el) => pending.add(el));
        reveal();
    }
    const revealSoon = () => { if (!revealTick && pending.size) { revealTick = true; requestAnimationFrame(() => reveal(true)); } };
    addEventListener('scroll', revealSoon, { passive: true });
    addEventListener('resize', revealSoon);

    /* ---------- focus picker ---------- */
    // ?focus= in the URL, else the last choice in this tab, else null ("all", not saved)
    function readFocus() {
        const q = new URLSearchParams(location.search).get('focus');
        if (FOCUSES.includes(q)) return q;
        let last = null;
        try { last = sessionStorage.getItem('focus'); } catch (_) { /* storage blocked */ }
        return FOCUSES.includes(last) ? last : null;
    }

    function setFocus(focus, { scroll = false, remember = true } = {}) {
        if (!FOCUSES.includes(focus)) return;
        document.documentElement.dataset.focus = focus;

        document.querySelectorAll('[data-focus]').forEach((b) =>
            b.setAttribute('aria-pressed', String(b.dataset.focus === focus)));
        document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== focus; });
        document.querySelectorAll('[data-stat]').forEach((s) => { s.hidden = !s.dataset.stat.split(' ').includes(focus); });

        const area = document.querySelector('[data-focus-area]');

        // replay the entrance of the panel that just appeared
        area.querySelectorAll('.panel, .stats, .head').forEach((el) => {
            el.classList.remove('is-swap');
            void el.offsetWidth;
            el.classList.add('is-swap');
        });

        if (remember) {
            try { sessionStorage.setItem('focus', focus); } catch (_) { /* storage blocked */ }
            const url = new URL(location.href);
            url.searchParams.set('focus', focus);
            history.replaceState(null, '', url);
        }

        window.HomeProjects.render(focus);
        if (scroll) {
            const target = document.getElementById('skills-heading');
            const top = target.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top, behavior: still ? 'auto' : 'smooth' });
        }
    }

    /* ---------- scroll: progress bar + hero parallax ---------- */
    function scrollEffects() {
        const bar = document.querySelector('[data-progress]');
        const media = document.querySelector('[data-parallax]');
        let ticking = false;
        const update = () => {
            ticking = false;
            const max = document.documentElement.scrollHeight - innerHeight;
            if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
            if (media && !still) {
                const y = Math.min(scrollY, innerHeight);
                media.style.setProperty('--py', `${y * 0.12}px`);
            }
            document.documentElement.classList.toggle('is-scrolled', scrollY > 8);
        };
        addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
        addEventListener('resize', update);
        update();
    }

    /* ---------- large title ----------
       The hero name is scaled (transform only, origin top-left) while the page
       scrolls the distance that brings it up to the bar; at the end it sits on
       the bar's name slot and cross-fades into it. Layout is measured once (and
       again on resize, font load and language change), never during scrolling. */
    function largeTitle() {
        const big = document.querySelector('[data-large-title]');
        const slot = document.querySelector('[data-bar-name]');
        const alt = document.querySelector('.hero__alt');   // small Latin name under 唐颢宸
        if (!big || !slot) return;
        let m = null;
        let ticking = false;
        const clamp = (v) => Math.min(Math.max(v, 0), 1);

        const measure = () => {
            big.style.transform = '';
            slot.style.transform = '';
            const r = big.getBoundingClientRect();
            const t = slot.getBoundingClientRect();
            const bigFont = parseFloat(getComputedStyle(big).fontSize);
            const slotFont = parseFloat(getComputedStyle(slot).fontSize);
            const scale = slotFont / bigFont;
            const first = [...big.querySelectorAll('.hero__line')].find((l) => l.getClientRects().length);
            const line = first ? first.getBoundingClientRect().height : bigFont;
            // where the shrunk first line has to end: vertically centred on the slot
            const endTop = t.top + t.height / 2 - (line * scale) / 2;
            m = {
                scale,
                dist: Math.max(r.top + scrollY - endTop, 1),
                dx: t.left - r.left,
                bottom: r.bottom + scrollY,
            };
            update();
        };

        const update = () => {
            ticking = false;
            if (!m) return;
            if (still) {   // no shrinking: just swap once the name has gone under the bar
                const on = scrollY > m.bottom - 40;
                slot.style.opacity = on ? 1 : 0;
                slot.classList.toggle('is-on', on);
                return;
            }
            const p = clamp(scrollY / m.dist);
            const s = 1 + (m.scale - 1) * p;
            const fade = clamp((p - 0.82) / 0.18);
            big.style.transform = p ? `translate3d(${m.dx * p}px, 0, 0) scale(${s})` : '';
            big.style.opacity = 1 - fade;
            if (alt) alt.style.opacity = 1 - clamp(p * 2.5);
            slot.style.opacity = fade;
            slot.style.transform = `translateY(${(1 - fade) * 6}px)`;
            slot.classList.toggle('is-on', fade > 0.6);
        };

        addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
        addEventListener('resize', measure);
        new MutationObserver(measure).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(measure);
        measure();
    }

    /* ---------- scroll intent ----------
       A small scrollable list inside the page should not hijack the wheel while
       the visitor is scrolling the page past it. While the page has scrolled in
       the last 400 ms (wheel, keyboard or momentum), the list is made
       non-scrollable (.is-passing = overflow hidden, scroll position kept), so the
       wheel goes on moving the page natively, smooth scrolling included. A wheel
       that starts after the page has come to rest scrolls the list; at either
       end of the list the page takes over again (overscroll-behavior: auto).
       Touch: a drag that starts inside the list always scrolls the list. */
    function scrollIntent() {
        const lists = [...document.querySelectorAll('[data-scroll-intent]')];
        if (!lists.length) return;
        const QUIET = 400;
        let last = 0;
        let passing = false;
        let timer = 0;
        const set = (on) => {
            if (on === passing) return;
            passing = on;
            lists.forEach((l) => l.classList.toggle('is-passing', on));
        };
        const settle = () => {
            const left = QUIET - (performance.now() - last);
            if (left > 0) timer = setTimeout(settle, left);
            else { timer = 0; set(false); }
        };
        addEventListener('scroll', () => {
            last = performance.now();
            set(true);
            if (!timer) timer = setTimeout(settle, QUIET);
        }, { passive: true });
        lists.forEach((l) => l.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse') { last = 0; set(false); }
        }, { passive: true }));
    }

    /* ---------- icons on the skill pills ----------
       Only where a real logo (or the marquee's own icon) exists; other pills stay plain. */
    const ICONS = {
        'Python': 'python', 'FastAPI': 'fastapi', 'Pandas': 'pandas', 'Node.js': 'nodedotjs', 'Socket.io': 'socketdotio',
        'Vue 3': 'vuedotjs', 'Vite': 'vite', 'JavaScript': 'javascript', 'Electron': 'electron', 'SwiftUI': 'swift',
        'Unity': 'unity', 'Unity (C#)': 'unity', 'C++': 'cplusplus', 'C++ / SDL2': 'cplusplus', 'Java': 'openjdk',
        'PHP': 'php', 'PHP (basics)': 'php', 'C / C++ (basics)': 'cplusplus', 'SQL': 'db', 'PL/SQL': 'db', 'SQLite': 'sqlite', 'DuckDB': 'duckdb', 'Linux': 'linux',
        'Nginx': 'nginx', 'Git': 'git', 'MCP': 'modelcontextprotocol', 'Agents': 'agent', 'Tool calling': 'tool',
        'RAG': 'rag', '.NET': 'dotnet', 'HTML / CSS': 'html5', 'Thunderbird add-on': 'thunderbird',
        'VRChat worlds & avatars': 'vrchat', 'UdonSharp': 'vrchat', 'Agent evaluation': 'agent',
        'Live agent UI (SSE)': 'agent', 'Framework design': 'agent', 'Sandboxing': 'tool',
    };
    function pillIcons() {
        document.querySelectorAll('.rows dd > span').forEach((pill) => {
            const en = pill.querySelector('.lang-en');
            const id = ICONS[(en || pill).textContent.trim()];
            if (!id || pill.querySelector('.ti')) return;
            pill.insertAdjacentHTML('afterbegin', `<svg class="ti" data-i="${id}" aria-hidden="true"><use href="#i-${id}"/></svg>`);
        });
    }

    function init() {
        document.documentElement.classList.add('js');
        watch();
        scrollEffects();
        largeTitle();
        scrollIntent();
        pillIcons();
        document.addEventListener('projects:rendered', () => watch(document.querySelector('[data-project-grid]')));

        document.querySelectorAll('[data-focus]').forEach((b) =>
            b.addEventListener('click', () => setFocus(b.dataset.focus, { scroll: true })));

        const initial = readFocus();
        setFocus(initial || 'all', { remember: Boolean(initial) });
        if (location.hash === '#work') {
            // the cards arrive after the browser's jump to #work: land on the section again
            document.addEventListener('projects:rendered', () => document.getElementById('work').scrollIntoView(), { once: true });
        }

        // hero name slides in once fonts are ready (avoids a re-layout mid-animation)
        const go = () => document.documentElement.classList.add('is-loaded');
        (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(go));
        setTimeout(go, 1200);
    }

    document.addEventListener('DOMContentLoaded', init);
})();
