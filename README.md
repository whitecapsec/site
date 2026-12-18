# whitecapsec.com

Source for [whitecapsec.com](https://www.whitecapsec.com), the site of whitecapsec labs: security research and open-source tools. Built with [Zola](https://www.getzola.org) and deployed to GitHub Pages.

This repository replaces `whitecapsec/whitecapsec.github.io` once the migration below is done.

## Local development

```bash
zola serve        # http://127.0.0.1:1111
zola build        # writes public/
zola check --skip-external-links
```

CI pins Zola v0.23.6 and verifies its checksum.

## Layout

| Path | What |
| --- | --- |
| `templates/` | `base.html` (head, CSP, nav, footer), `index.html` (home), `section.html`, `page.html`, `404.html`, `partials/` |
| `sass/site.scss` | The "summit" design system: granite, snow, glacier, one rescue-orange flare |
| `content/` | `tools/` (one page per tool), `research/`, `trust/`, `about/`, `learn/` (migrated posts, with redirects from `/posts/...`) |
| `static/` | Self-hosted fonts (Archivo variable, IBM Plex Mono, OFL), `js/site.js`, the peak mark, `favicon.svg`, `.well-known/security.txt` |

## Rules

- No third-party requests: fonts and scripts are self-hosted. The Content Security Policy in `base.html` allows only `'self'`.
- No inline scripts or inline styles (they would break the CSP). Syntax highlighting is off for the same reason; add class-based highlighting if needed.
- The site works without JavaScript; `site.js` only animates the hero ledger and wires copy buttons.
- Flare orange (`--flare`) is for primary actions, failures and key figures only.

## Migration from whitecapsec.github.io

1. Review this site on a preview (see below).
2. In the old repository, remove the `CNAME` and disable Pages (or archive the repository).
3. In this repository: Settings > Pages > Source: GitHub Actions. Set the custom domain to `www.whitecapsec.com` and enforce HTTPS.
4. Add the repository variable `PAGES_ENABLED=true` so the deploy job runs.
5. Check DNS still points at GitHub Pages and that `/posts/mfa/` redirects to `/learn/mfa/`.

Until step 4, CI builds and checks every push but deploys nothing.

## Before launch

- [ ] Publish `/attestations/restore-drill/v1/` and `/attestations/clean-point/v1/`, and switch backdrill's `predicateType` to them.
- [ ] Sync backdrill's `docs/` into the site at each release tag.
- [ ] Open Graph images.
- [ ] Confirm the security contact address and the `Expires` date in `security.txt`.
