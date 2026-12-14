/* Project detail page: project.html?p=<slug>
   Data comes from js/projects-data.js (content/projects/<slug>/{en,zh,fr}.md).
   All three languages are rendered up front into .lang-* wrappers, so the
   language switcher keeps working through the same CSS as the rest of the site.
   ```mermaid code blocks are drawn as diagrams (Mermaid is loaded only when a
   page has one) and redrawn when the light/dark theme changes.
   An image alone in its paragraph becomes a figure; its markdown title
   ![alt](file.png "caption") is shown as the caption under it. Images already
   placed in the text are left out of the gallery at the bottom.
   Front matter "stats:" draws a row of number cards under the hero:
     stats:
       - 2–5% | of the original's user base
       - 1000+ | users | users          (optional 3rd part: icon name, see ICON)
   A zh.md / fr.md without stats uses the English ones. */
(() => {
    'use strict';

    const P = window.Projects;
    const MERMAID = 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';

    const UI = {
        en: { info: 'Project info', gallery: 'Project gallery', all: '← All projects', contact: 'Get in touch', missing: 'Loading failed. Please open this page in a browser app.' },
        zh: { info: '项目信息', gallery: '项目展示', all: '← 全部项目', contact: '联系我', missing: '加载出现问题，请在浏览器 App 中打开。' },
        fr: { info: 'Fiche projet', gallery: 'Galerie du projet', all: '← Tous les projets', contact: 'Me contacter', missing: 'Problème de chargement. Ouvrez cette page dans une app de navigateur.' },
    };

    const inline = (s) => marked.parseInline(String(s || ''));

    // icons for stats (24px, stroke = currentColor)
    const ICON = {
        users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
        download: '<path d="M12 3.5v12M7 10.5l5 5 5-5"/><path d="M4 18.5v1.5h16v-1.5"/>',
        star: '<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
        clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
        check: '<circle cx="12" cy="12" r="8.5"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/>',
        chart: '<path d="M4 20h16"/><path d="M7 16.5v-4M12 16.5V7M17 16.5v-7"/>',
        code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
        vr: '<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5v7a1.5 1.5 0 0 1-1.5 1.5h-4l-2-2.5h-3l-2 2.5h-4A1.5 1.5 0 0 1 3 15.5z"/><circle cx="8" cy="11.5" r="1.6"/><circle cx="16" cy="11.5" r="1.6"/>',
        phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
        store: '<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12v8h13v-8M10 20v-4.5h4V20"/>',
    };

    // "- 1000+ | users | users" -> { value, label, icon }
    function stats(meta) {
        return P.list(meta.stats).map((line) => {
            const [value, label = '', icon = ''] = line.split('|').map((x) => x.trim());
            return value ? { value, label, icon: ICON[icon.toLowerCase()] || '' } : null;
        }).filter(Boolean);
    }

    // <p><img title="…"></p> -> <figure><img><figcaption>…</figcaption></figure>
    function figures(html) {
        const t = document.createElement('template');
        t.innerHTML = html;
        t.content.querySelectorAll('p').forEach((p) => {
            const imgs = [...p.children].filter((c) => c.tagName === 'IMG');
            if (!imgs.length || imgs.length !== p.children.length || p.textContent.trim()) return;
            const fig = document.createElement('figure');
            fig.className = imgs.length > 1 ? 'detail__fig detail__fig--row' : 'detail__fig';
            imgs.forEach((img) => fig.appendChild(img));
            // known size -> reserve the box before the image loads (css/detail.css .detail__fig img[width])
            imgs.forEach((img) => {
                const w = Number(img.getAttribute('width'));
                const h = Number(img.getAttribute('height'));
                if (w && h) img.style.cssText += `--w:${w}px;--ar:${(w / h).toFixed(4)};`;
            });
            const caption = imgs.map((img) => img.getAttribute('title') || '').filter(Boolean).join(' · ');
            imgs.forEach((img) => img.removeAttribute('title'));
            if (caption) {
                const cap = document.createElement('figcaption');
                cap.innerHTML = inline(caption);
                fig.appendChild(cap);
            }
            p.replaceWith(fig);
        });
        return t.innerHTML;
    }

    function render(slug, lang, cls, { meta, body }, sizeMap) {
        const ui = UI[lang];
        const facts = Array.isArray(meta.facts) ? meta.facts.filter(Array.isArray) : [];
        const links = P.list(meta.links).map((l) => l.match(/^\[(.+)\]\((.+)\)$/)).filter(Boolean);
        const article = figures(P.fixPaths(slug, marked.parse(body), sizeMap));
        const placed = new Set([...article.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]));
        const shots = P.list(meta.gallery).map((g) => P.image(slug, g)).filter(({ src }) => !placed.has(src));

        const gallery = shots.map(({ alt, src }, i) => `<img class="detail__shot" src="${P.esc(src)}" alt="${P.esc(alt)}"${P.dims(sizeMap, src)}${i ? ' loading="lazy"' : ''}>`).join('');
        // a project without screenshots shows no gallery (the old striped "plate" carried no information)
        const showGallery = shots.length > 0;
        const numbers = stats(meta);

        return `
        <div class="detail__lang ${cls}">
            <section class="detail__hero">
                <p class="detail__kind">${inline(meta.kind)}</p>
                <h1 class="detail__title">${inline(meta.title)}</h1>
                <div class="detail__tags">${P.tags(meta.tags).map((t) => `<span>${P.esc(t)}</span>`).join('')}</div>
            </section>
            ${numbers.length ? `<dl class="detail__stats">${numbers.map(({ value, label, icon }) => `
                <div class="detail__stat">
                    <dt>${icon ? `<svg class="detail__stat-ico" viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>` : ''}<span>${inline(value)}</span></dt>
                    <dd>${inline(label)}</dd>
                </div>`).join('')}
            </dl>` : ''}
            <div class="detail__grid">
                <article class="detail__card detail__md">${article}</article>
                <aside class="detail__card">
                    <h2 class="detail__h">${ui.info}</h2>
                    <dl class="detail__facts">
                        ${facts.map(([k, v]) => `<div><dt>${inline(k)}</dt><dd>${inline(v)}</dd></div>`).join('')}
                    </dl>
                    <div class="detail__links">
                        ${links.map(([, label, href]) => `<a class="detail__link" href="${P.esc(P.resolve(slug, href))}" target="_blank" rel="noopener noreferrer">${inline(label)}</a>`).join('')}
                        <a class="detail__link" href="index.html#work">${ui.all}</a>
                        <a class="detail__link" href="index.html#contact">${ui.contact}</a>
                    </div>
                </aside>
            </div>
            ${showGallery ? `<section class="detail__gallery">
                <h2 class="detail__h">${ui.gallery}</h2>
                <div class="detail__shots">${gallery}</div>
            </section>` : ''}
        </div>`;
    }

    /* ---------- Mermaid ---------- */
    let mermaidLib = null;
    let mermaidRun = 0;

    async function drawDiagrams(root) {
        const blocks = root.querySelectorAll('[data-mermaid]');
        if (!blocks.length) return;
        mermaidLib = mermaidLib || (await import(MERMAID)).default;
        // Mermaid sizes each box from the text it measures; measuring with the fallback font and
        // drawing with Inter later cuts off the last line of wrapped labels, so wait for Inter (max 3 s)
        if (document.fonts && document.fonts.load) {
            await Promise.race([document.fonts.load('16px Inter').catch(() => null), new Promise((r) => setTimeout(r, 3000))]);
        }
        const dark = document.documentElement.dataset.theme === 'dark';
        mermaidLib.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict', fontFamily: 'Inter, system-ui, sans-serif' });
        const run = ++mermaidRun;
        for (const [i, el] of [...blocks].entries()) {
            try {
                // render() draws in an off-screen node, so diagrams inside the hidden languages work too
                const { svg } = await mermaidLib.render(`mmd-${run}-${i}`, el.dataset.mermaid);
                el.innerHTML = svg;
            } catch (err) {
                el.innerHTML = `<pre><code>${P.esc(el.dataset.mermaid)}</code></pre>`;
            }
        }
    }

    function prepareDiagrams(root) {
        root.querySelectorAll('pre > code.language-mermaid').forEach((code) => {
            const box = document.createElement('div');
            box.className = 'detail__diagram';
            box.dataset.mermaid = code.textContent;
            code.parentElement.replaceWith(box);
        });
    }

    /* ---------- page ---------- */
    async function init() {
        const root = document.querySelector('[data-project-detail]');
        if (!root) return;
        const slug = new URLSearchParams(location.search).get('p') || '';
        if (!/^[a-z0-9-]+$/.test(slug)) { location.replace('index.html#work'); return; }

        try {
            const [project, sizeMap] = await Promise.all([P.loadProject(slug), P.sizes(slug)]);
            root.innerHTML = P.LANGS.map(([lang, cls]) => render(slug, lang, cls, project[lang], sizeMap)).join('');

            // per-language tab titles, then re-apply the current language so lang.js picks them up
            P.LANGS.forEach(([lang]) => {
                const title = String(project[lang].meta.title || slug).replace(/[*_`]/g, '');
                document.documentElement.dataset[`title${lang[0].toUpperCase()}${lang.slice(1)}`] =
                    `${title} — ${lang === 'zh' ? '唐颢宸' : 'Haochen Tang'}`;
            });
            if (window.setLanguage) window.setLanguage(document.documentElement.lang, { persist: false });

            prepareDiagrams(root);
            drawDiagrams(root);
            new MutationObserver(() => drawDiagrams(root))
                .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        } catch (_) {
            root.innerHTML = P.LANGS.map(([lang, cls]) => `<p class="detail__card ${cls}">${UI[lang].missing}</p>`).join('');
        }
        root.removeAttribute('aria-busy');
    }

    document.addEventListener('DOMContentLoaded', init);
})();
