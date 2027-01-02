/* GitHub contributions block on the home page: fills the four numbers, the
   footnote, and the activity log from data/contributions.json (refreshed daily
   by .github/workflows/contributions.yml). Release download counts are also
   refreshed silently from GitHub's public REST API (with a 10-minute
   localStorage cache and graceful fallback to the JSON snapshot). Repository
   star counts are fetched in the browser when the timeline renders. */
(() => {
    'use strict';

    const DL_CACHE_KEY = 'gh_dl_cache_v1';
    const DL_CACHE_TTL = 10 * 60 * 1000;
    const STAR_CACHE_KEY = 'gh_star_cache_v1';
    const STAR_CACHE_TTL = 10 * 60 * 1000;

    const tri = ([en, zh, fr]) =>
        `<span class="lang-en">${en}</span><span class="lang-cn">${zh}</span><span class="lang-fr">${fr}</span>`;
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const STATE = {
        open: 'Open', merged: 'Merged', closed: 'Closed', issueOpen: 'Open issue', issueClosed: 'Closed issue',
    };
    // GitHub Octicons (MIT), 16px
    const ICON = {
        open: 'M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z',
        merged: 'M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z',
        closed: 'M3.25 1A2.25 2.25 0 0 1 4 5.372v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.251 2.251 0 0 1 3.25 1Zm9.5 5.5a.75.75 0 0 1 .75.75v3.378a2.251 2.251 0 1 1-1.5 0V7.25a.75.75 0 0 1 .75-.75Zm-2.03-5.273a.75.75 0 0 1 1.06 0l.97.97.97-.97a.748.748 0 0 1 1.265.332.75.75 0 0 1-.205.729l-.97.97.97.97a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018l-.97-.97-.97.97a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734l.97-.97-.97-.97a.75.75 0 0 1 0-1.06ZM2.5 12.25a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0ZM3.25 3.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm9.5 9.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z',
        issueOpen: 'M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z',
        issueClosed: 'M11.28 6.78a.75.75 0 0 0-1.06-1.06L7.25 8.69 5.78 7.22a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l3.5-3.5ZM16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0Zm-1.5 0a6.5 6.5 0 1 0-13 0 6.5 6.5 0 0 0 13 0Z',
    };

    const stateOf = (item) => (item.kind === 'issue' ? (item.state === 'open' ? 'issueOpen' : 'issueClosed') : item.state);

    // "2026-11-18" -> Nov 18 / 11/18 / 18 nov.
    function date(iso) {
        const d = new Date(`${iso}T12:00:00`);
        const f = (locale, month) => d.toLocaleDateString(locale, { month, day: 'numeric' });
        return tri([f('en-US', 'short'), f('zh-CN', 'numeric'), f('fr-FR', 'short')]);
    }

    function row(item) {
        const key = stateOf(item) in ICON ? stateOf(item) : 'open';
        const stars = item.stars !== undefined && item.stars !== null && Number.isFinite(Number(item.stars))
            ? Math.max(0, Number(item.stars)) : null;
        const starText = stars === null ? '–' : stars.toLocaleString('en-US');
        const starLabel = `<span class="gh-stars" data-gh-stars-for="${esc(item.repo)}" title="${starText} stars" aria-label="${starText} stars"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L.8 7.7l6.4-.9Z"/></svg><span>${starText}</span></span>`;
        return `<div class="gh__row">
            <time class="gh-date" datetime="${esc(item.created)}">${date(item.created)}</time>
            <svg class="gh-ico gh-ico--${key}" viewBox="0 0 16 16" role="img" aria-label="${STATE[key]}"><title>${STATE[key]}</title><path d="${ICON[key]}"/></svg>
            <span class="gh-kind gh-kind--${item.kind}">${item.kind === 'pr' ? 'PR' : 'Issue'}</span>
            <span class="gh-repo-wrap"><a class="gh-repo" title="${esc(item.repo)}" aria-label="${esc(item.repo)}" href="https://github.com/${esc(item.repo)}" target="_blank" rel="noopener noreferrer">${esc(item.repo)}</a>${starLabel}</span>
            <a class="gh-title" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" title="${esc(item.title)}">${esc(item.title)}</a>
        </div>`;
    }

    function applyDownloadCount(el, total) {
        el.textContent = String(total);
        el.title = total.toLocaleString('en-US');
    }

    function refreshDownloads(el, repos) {
        if (!el || !Array.isArray(repos) || !repos.length || !window.fetch) return;
        const reposKey = repos.join(',');
        try {
            const cached = JSON.parse(localStorage.getItem(DL_CACHE_KEY) || 'null');
            if (cached && cached.reposKey === reposKey && typeof cached.total === 'number' && Date.now() - cached.ts < DL_CACHE_TTL) {
                applyDownloadCount(el, cached.total);
                return;
            }
        } catch { /* ignore storage errors */ }

        Promise.all(repos.map((repo) =>
            fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, {
                headers: { Accept: 'application/vnd.github+json' },
            }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        )).then((lists) => {
            const total = lists.flat().reduce((sum, rel) =>
                sum + (rel.assets || []).reduce((s, a) => s + (a.download_count || 0), 0), 0);
            if (!Number.isFinite(total)) return;
            applyDownloadCount(el, total);
            try {
                localStorage.setItem(DL_CACHE_KEY, JSON.stringify({ ts: Date.now(), reposKey, total }));
            } catch { /* ignore storage errors */ }
        }).catch(() => { /* keep snapshot count silently */ });
    }

    function fitRepos(root) {
        const links = [...root.querySelectorAll('.gh-repo')];
        if (!links.length || !window.ResizeObserver) return;
        const ctx = document.createElement('canvas').getContext('2d');
        if (!ctx) return;
        const shorten = (text, n) => n >= text.length ? text :
            `${text.slice(0, Math.ceil(n / 2))}…${text.slice(-Math.floor(n / 2))}`;
        function fit(link, width) {
            if (!width) return;
            const [owner, repo] = link.title.split('/');
            if (!repo) return;
            let a = owner.length, b = repo.length;
            let label = link.title;
            // Spend the available pixels on the repository before the owner.
            while (ctx.measureText(label).width > width - 1) {
                if (a > 3) a = a === owner.length ? a - 2 : a - 1;
                else if (b > 3) b = b === repo.length ? b - 2 : b - 1;
                else break;
                label = `${shorten(owner, a)}/${shorten(repo, b)}`;
            }
            if (link.textContent !== label) link.textContent = label;
        }
        function setFont() {
            const s = getComputedStyle(links[0]);
            ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
        }
        const observer = new ResizeObserver(entries => {
            setFont();
            entries.forEach(({ target, contentRect }) => fit(target, contentRect.width));
        });
        links.forEach(link => observer.observe(link));
        document.fonts?.ready.then(() => {
            setFont();
            const widths = links.map(link => link.getBoundingClientRect().width);
            links.forEach((link, i) => fit(link, widths[i]));
        });
    }

    function applyStarCount(el, total) {
        const text = total.toLocaleString('en-US');
        el.lastElementChild.textContent = text;
        el.title = `${text} stars`;
        el.setAttribute('aria-label', `${text} stars`);
    }

    function refreshStars(root, repos) {
        if (!root || !Array.isArray(repos) || !repos.length || !window.fetch) return;
        const labels = [...root.querySelectorAll('[data-gh-stars-for]')];
        const update = (repo, total) => labels
            .filter((el) => el.dataset.ghStarsFor === repo)
            .forEach((el) => applyStarCount(el, total));
        const reposKey = repos.join(',');
        try {
            const cached = JSON.parse(localStorage.getItem(STAR_CACHE_KEY) || 'null');
            if (cached && cached.reposKey === reposKey && typeof cached.counts === 'object' && Date.now() - cached.ts < STAR_CACHE_TTL) {
                Object.entries(cached.counts).forEach(([repo, total]) => update(repo, total));
                return;
            }
        } catch { /* ignore storage errors */ }

        Promise.all(repos.map((repo) =>
            fetch(`https://api.github.com/repos/${repo}`, {
                headers: { Accept: 'application/vnd.github+json' },
            }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
                .then(({ stargazers_count: total }) => {
                    if (!Number.isInteger(total)) return null;
                    update(repo, total);
                    return [repo, total];
                })
                .catch(() => null)
        )).then((results) => {
            const entries = results.filter(Boolean);
            const counts = Object.fromEntries(entries);
            if (entries.length !== repos.length) return;
            try {
                localStorage.setItem(STAR_CACHE_KEY, JSON.stringify({ ts: Date.now(), reposKey, counts }));
            } catch { /* ignore storage errors */ }
        }).catch(() => { /* keep snapshot counts silently */ });
    }

    function render(root, data) {
        const prs = (data.prs || []).map((p) => ({ ...p, kind: 'pr' }));
        const issues = (data.issues || []).map((i) => ({ ...i, kind: 'issue' }));
        const all = [...prs, ...issues].sort((a, b) => b.created.localeCompare(a.created));

        const merged = prs.filter((p) => p.state === 'merged').length;
        const closed = prs.filter((p) => p.state === 'closed').length;
        const open = prs.filter((p) => p.state === 'open').length;
        const decided = merged + closed;
        const mergedRepos = new Set(prs.filter((p) => p.state === 'merged').map((p) => p.repo)).size;

        const numbers = {
            merged,
            mergeRate: decided ? `${Math.round((merged / decided) * 100)}%` : '–',
            downloads: typeof data.downloads === 'number' ? String(data.downloads) : '–',
            activeDays: typeof data.activeDays === 'number' ? data.activeDays : '–',
        };

        root.querySelectorAll('[data-gh-n]').forEach((el) => {
            const key = el.dataset.ghN;
            el.textContent = numbers[key];
            if (key === 'downloads' && typeof data.downloads === 'number') {
                el.title = data.downloads.toLocaleString('en-US');
            } else if (key === 'mergeRate' && decided) {
                el.title = `${merged}/${decided}`;
            }
        });

        const note = root.querySelector('[data-gh-note]');
        if (note) {
            note.innerHTML = tri([
                `${merged} of ${decided} decided external PRs accepted (${open} open) across ${mergedRepos} repos; release asset downloads only; active days match the calendar.`,
                `外部 PR ${merged}/${decided} 被接受（${open} 待审），分布于 ${mergedRepos} 个仓库；下载仅计 Release 附件；活跃天口径同日历图。`,
                `${merged} PR externes acceptées sur ${decided} closes (${open} en cours) dans ${mergedRepos} dépôts ; téléchargements de releases uniquement ; jours actifs comme le calendrier.`,
            ]);
        }

        root.querySelector('[data-gh-updated]').innerHTML = `${tri(['Updated', '更新于', 'Mis à jour le'])} ${esc(data.updated || '')}`;

        let year = '';
        root.querySelector('[data-gh-log]').innerHTML = all.map((item) => {
            const y = item.created.slice(0, 4);
            const head = y !== year ? `<div class="gh__row gh__year"><span>${y}</span></div>` : '';
            year = y;
            return head + row(item);
        }).join('');

        fitRepos(root);
        refreshDownloads(root.querySelector('[data-gh-n="downloads"]'), data.releaseRepos);
        refreshStars(root, [...new Set(all.map((item) => item.repo).filter(Boolean))]);
    }

    /* Month names above the calendar image, in the page's language. The image
       (ghchart) shows 53 week columns, 12px apart on a 636px grid; the last column
       is the current week (weeks start on Sunday, dates in UTC). A month is
       labelled at the first column whose Sunday falls in it; the partial month in
       column 0 is labelled only when the next label is at least 3 columns away. */
    function months(el) {
        const DAY = 86400000;
        const now = new Date();
        const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
        const first = today - new Date(today).getUTCDay() * DAY - 52 * 7 * DAY;
        const cols = [];
        for (let c = 0; c < 53; c += 1) {
            const d = new Date(first + c * 7 * DAY);
            const prev = c ? new Date(first + (c - 1) * 7 * DAY) : null;
            if (!prev || prev.getUTCMonth() !== d.getUTCMonth()) cols.push([c, d]);
        }
        if (cols.length > 1 && cols[0][0] === 0 && cols[1][0] < 3) cols.shift();
        const name = (d, locale) => d.toLocaleDateString(locale, { month: 'short', timeZone: 'UTC' });
        el.innerHTML = cols.filter(([c]) => c < 51).map(([c, d]) =>
            `<span style="left:${((c * 12) / 636) * 100}%">${tri([name(d, 'en-US'), name(d, 'zh-CN'), name(d, 'fr-FR')])}</span>`).join('');
    }

    function init() {
        const root = document.querySelector('[data-contrib]');
        if (!root) return;
        const monthRow = root.querySelector('[data-gh-months]');
        if (monthRow) months(monthRow);
        fetch('data/contributions.json', { cache: 'no-cache' })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((data) => render(root, data))
            .catch(() => {
                root.querySelector('[data-gh-log]').innerHTML =
                    `<p class="gh__lbl">${tri(['Contribution data is unavailable right now.', '贡献数据暂时无法加载。', 'Données de contribution indisponibles pour le moment.'])}</p>`;
            });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
