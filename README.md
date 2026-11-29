# playcarhop.com

The coming-soon page for carhop, a pretend order taking game made for kids, for iPad and iPhone.
Plain HTML, SVG and a little JavaScript: no build step, no analytics, no cookies.

## Files

- `index.html`: the coming-soon page, styles inline
- `privacy/`, `support/`: the privacy policy and support pages the App Store listing links to,
  styled by `site.css`
- `drive-thru.svg`: the restaurant from outside on a snowy evening, with bunting and a "coming soon" sign in the window
  (drawn by the app repo's tools/site/make_scene_data.py; its WEATHER setting picks the season)
- `drive-thru.js`: customers drive up to the window, wave and drive off, each one a new
  car and customer put together the way the app does it. When the scene's weather has falling
  snow (art.js's `snow`), flakes drift down in front of it all. With Reduce Motion it's one still frame
- `art.js`: the app's cut-paper car and customer parts (generated, don't edit by hand)
- `logo.svg`: the app's logo
- `heart.svg`, `butterfly.svg`: the footer's cut-paper heart and butterfly ("made with love in tennessee")
- `og-image.png`: the link preview (1200 x 630)
- `apple-touch-icon.png`, `favicon.ico`
- `CNAME` keeps the custom domain on every deploy; `.nojekyll` serves the files as they are

To check it locally, open `index.html` in a browser.

## Hosting

GitHub Pages, deploying from `main` (root). This repo is public because Pages
needs that on a free plan, so keep anything unpublished out of it.

DNS is at Cloudflare, all **DNS only** (grey cloud):

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `heyitsryanwells.github.io` |

The domain's MX and TXT records are Cloudflare Email Routing's (for
hello@playcarhop.com): leave them alone.
