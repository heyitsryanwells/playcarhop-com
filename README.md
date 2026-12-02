# playcarhop.com

The coming-soon site for carhop, a pretend order taking game made for children, for iPad and iPhone.
Plain HTML, SVG and a little JavaScript: no build step and no cookies. Visits are counted by
Cloudflare Web Analytics (cookieless; its snippet ends every page, and the privacy page says so),
in Cloudflare's dashboard under Web Analytics › playcarhop.com, set to "Enable with JS Snippet
installation", since the site's traffic goes straight to GitHub Pages rather than through Cloudflare.

## Files

- `index.html`: the home page, styles inline. First the drive-thru, "coming soon" and the launch
  sign-up on a white card, where grown-ups leave an email to hear when carhop launches and get its
  printable drive-thru menu now (beside the drive-thru on landscape screens, under it on portrait
  ones, so both are on the first screen). Its form posts straight to Kit (no script), which adds them
  at once (no confirmation email), sends the welcome email with the menu and, later, the newsletter,
  and sends people on to `menu/thanks/`. Below: "what's carhop?" (free play and store mode), the
  skills it builds, then the printable menu's two sheets (all on `menu/` until 2026-12-01, when the
  two pages became one)
- `privacy/`, `support/`: the privacy policy and support pages the App Store listing links to,
  styled by `site.css`
- `menu/`: since 2026-12-01 its page just sends people on to the home page's sign-up (a meta refresh,
  no script), keeping its title and link preview, so the links already shared still work and still
  show the menu. Beside it are the files the sign-up uses: `thanks/`, where Kit sends people after
  they sign up, and `carhop-menu.pdf`, which the welcome email links to (keep both where they are),
  all made by the app repo's tools/site scripts: the PDF and its pictures `menu-front.png` and
  `menu-back.png` by make_menu_pdf.py (`--pages`), `paper-button.svg` and
  `paper-button-pressed.svg` by make_paper_button.py, and `og-image.png`, the link preview of both
  the home page and `menu/` (1200 x 630: the menu's front page up close, with the app icon over
  "coming soon to iPad and iPhone" until carhop launches), by make_menu_preview.py from the menu's
  pictures; the pages ask for it as `og-image.png?v=2`, so bump that when the picture changes
- `email/`: the pictures in the welcome email Kit sends when someone signs up, which Kit loads from
  here: `logo.png`, `menu.png` (the menu's two pages) and `made-with-love.png` (the footer's heart and
  butterfly, under "made with love in tennessee" at its foot). The app repo's tools/site/make_email_art.py
  draws them from `logo.svg`, `heart.svg`, `butterfly.svg` and the menu's pictures; re-run it when
  any of those change
- `drive-thru.svg`: the restaurant from outside on a snowy evening, with bunting and a "coming soon" sign in the window
  (drawn by the app repo's tools/site/make_scene_data.py; its WEATHER setting picks the season)
- `drive-thru.js`: customers drive up to the window, wave and drive off, each one a new
  car and customer put together the way the app does it. When the scene's weather has falling
  snow (art.js's `snow`), flakes drift down in front of it all. With Reduce Motion it's one still frame
- `art.js`: the app's cut-paper car and customer parts (generated, don't edit by hand)
- `logo.svg`: the app's logo
- `fonts/`: Nunito, the brand's marketing face (`nunito-latin.woff2`, the Latin variable font from
  Google Fonts, every weight from 200 to 1000), with its licence, `OFL.txt`. Every page's type is SF Pro
  Rounded where Apple's browsers have it, then Nunito (Chrome, Edge and Firefox, Windows, Android),
  then the system font. Apple devices never fetch Nunito, and since it's served from here, no
  request goes to Google. `site.css` and the home page's own styles each have its `@font-face`
- `heart.svg`, `butterfly.svg`: the footer's cut-paper heart and butterfly ("made with love in tennessee"),
  and `menu-arrow.svg`, the arrow from the home page to the menu page, unused since the two became one
  (all by the app repo's tools/site/make_footer_art.py)
- `og-image.png`: the coming-soon link preview (1200 x 630, make_site_assets.py's), which no page uses
  since 2026-12-01: the home page and `menu/` show `menu/og-image.png`. Kept, so earlier shares still
  find their picture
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

The domain's mail is Google Workspace's (its MX records, the SPF and `google._domainkey` TXT
records, and DMARC at `p=reject`), and Kit sends the menu's emails as playcarhop.com through three
CNAMEs, also DNS only (`ckespa`, `cka._domainkey` and `cka2._domainkey`): leave them all alone.
