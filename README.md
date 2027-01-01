# playcarhop.com

The site for carhop, a pretend drive-thru game made for children, for iPad and iPhone, on the App
Store since December 2026. Plain HTML, SVG and a little JavaScript: no build step and no cookies.
Visits are counted by Cloudflare Web Analytics (cookieless; its snippet ends every page, and the
privacy page says so), in Cloudflare's dashboard under Web Analytics › playcarhop.com, set to
"Enable with JS Snippet installation", since the site's traffic goes straight to GitHub Pages rather
than through Cloudflare.

## Pages

Rebuilt on 2026-12-18, when carhop went on the App Store, from a coming-soon page into carhop's own
site. Every page has the same header (the logo; about, updates, support and contact; a blue paper
"get carhop" button to the App Store), the same footer (three columns of links, "made with love in
tennessee" and the logo) and Safari's Smart App Banner (`apple-itunes-app`). They're written out on
each page, so change them on every page. `site.css` styles them all; bump its `?v=` when it changes.

- `index.html`: the home page. First "now open!": the drive-thru live on an iPad (`drive-thru-wide.svg`,
  animated by `art.js` and `drive-thru.js`), a customer's order on an iPhone in front of it and the
  order taker beside them, then the App Store badge. Below: five promises under icons that
  move (`art/moving/`), the two ways to play (free play and We're Open!) and decorating, the foods and
  decorations, "hi, grown-ups" (what your child practices, what makes carhop safe), the printable menu,
  and the badge again
- `about/`: Ryan and McKenzie, as carhop characters
- `updates/`: a history of what's new, newest first, and `updates/feed.xml`, its RSS feed. Each version
  gets a small card: a picture, its date and number, a title and a short bulleted list (sub-bullets for
  the parts of one thing), with no links.
  Add it to both, with the same words
- `contact/`: email links by topic, all to hello@playcarhop.com with the subject filled in
- `support/`: the FAQ, which the App Store listing links to (keep its address)
- `privacy/`: the privacy policy, which the App Store listing links to (keep its address)
- `menu/`: the printable drive-thru menu, open to everyone, and a sign-up for new ones by email. Its form posts straight to Kit's "drive-thru
  menu" form (no script), which adds people at once (no confirmation email), sends the welcome email
  with the menu and, later, the newsletter, and sends them on to `menu/thanks/`. Beside it are the
  files the sign-up uses: `carhop-menu.pdf`, which the welcome email links to (keep it where it is),
  its pictures `menu-front.png` and `menu-back.png` (make_menu_pdf.py `--pages`), the paper buttons
  `paper-button.svg` and `paper-button-pressed.svg` (make_paper_button.py) and `og-image.png`, its link
  preview (make_menu_preview.py)

- `404.html`: what GitHub Pages shows for an address that isn't there, like /Menu with a capital M.
  It's served at any depth, so its links start with `/`; it's `noindex`

## Search

- `robots.txt` lets every crawler in, search engines' and AI assistants' alike, and points them to
  `sitemap.xml`. When a page's words change, set its `lastmod` to that day, and leave the others: Google
  goes by the dates only while they're right. `menu/thanks/` stays out of it (`noindex`)
- `index.html` has structured data (JSON-LD) that says which carhop this is, since the name is also a
  job and a used-car dealer's. It says only what the page says, with no price and no ratings: change them together
- `support/`'s questions are the ones parents ask, and each answer names carhop or says enough to
  make sense quoted by itself. Each page has its own title and description, and `og:description`
  says the same as the description (but on `privacy/` and `menu/thanks/`)

## Pictures

All drawn by the app repo's tools/site scripts, from the app's own art. Don't edit them by hand.

- `drive-thru.svg`, `drive-thru-wide.svg`: the restaurant from outside on a snowy evening, now open,
  with the Grand Opening banner, the Balloons and a sage "now open" sign in the window; the wide one
  has the art past the canvas too, more sky and lane, for the home page's iPad (make_scene_data.py;
  its WEATHER setting picks the season, its OPEN setting brings back the coming-soon scene)
- `drive-thru.js`: customers drive up to the window, wave and drive off, each one a new car and
  customer put together the way the app does it. When the scene's weather has falling snow (art.js's
  `snow`), flakes drift down in front of it all, over the band `#snow`'s `data-top` and
  `data-height` give (the scene's own, unless the page shows more). With Reduce Motion it's one still frame
- `art.js`: the app's cut-paper car and customer parts (generated, don't edit by hand)
- `art/`: foods, Store things, icons, the order taker and Ryan and McKenzie as carhop characters,
  and `pictures/`: screenshots for the web (make_site_art.py)
- `art/app-store-badge.svg`: Apple's "Download on the App Store" badge, black, US English, the one
  Apple's App Store Marketing Tools give for carhop (toolbox.marketingtools.apple.com, 2026-12-18).
  It's Apple's own art: use it as it is, never redrawn, recoloured or cropped, at least 40 pixels tall
  with a quarter of its height clear around it, and only as a link to carhop on the App Store
- `og-image.png`: the link preview of every page but `menu/` (1200 x 630, "now open!" beside the home
  page's iPad, iPhone and order taker), by make_home_preview.py. The pages ask for it as
  `og-image.png?v=7`, so bump that when it changes
- `logo.svg`, `apple-touch-icon.png`, `favicon.ico` (make_site_assets.py)
- `heart.svg`, `butterfly.svg`: the footer's cut-paper heart and butterfly, and `menu-arrow.svg`,
  unused since 2026-12-01 (make_footer_art.py)
- `email/`: the pictures in the welcome email Kit sends, which Kit loads from here
  (make_email_art.py); re-run it when the logo, heart, butterfly or menu change
- `fonts/`: carhop's own lettering, which every word on every page is set in, in four weights:
  Regular, SemiBold, Bold and Black (`carhop-*.woff`, by the app repo's make_carhop_font.py, whose
  copies these are). `site.css` says which weights each stands in for, and every page asks for all four
  early (`rel="preload"`). It's served from here, so no request goes anywhere else.
  A picture can't use the page's font, so the words on the drive-thru window's sign are drawn as shapes
  (make_scene_data.py). Nunito (`nunito-latin.woff2`, with its licence, `OFL.txt`) was the site's font
  until then: no page or picture on the site uses it now, but the script that draws the App Store's
  screenshots reads it from here
- `CNAME` keeps the custom domain on every deploy; `.nojekyll` serves the files as they are

To check it locally, serve the folder (`python3 -m http.server`) and open it in a browser.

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
