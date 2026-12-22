# Laxt Line Studio

A portfolio website for Laxt Line Studio. Visitors can browse the studio’s video
edits, photography and design work, open a project in fullscreen and contact the
studio on WhatsApp.

## My role

I built the original website and handed over the full source code to the client.
The client later updated the site. The galleries showcase the studio’s creative work.

## Live demo

[Open Laxt Line Studio](https://laxtline.suryakant321pradhan.workers.dev/)

The site is fully static and served from Cloudflare Workers. Gallery images and videos are delivered from ImageKit's CDN.

## Tech stack

| Area | Implementation |
| --- | --- |
| Frontend | HTML5, CSS3 and vanilla JavaScript. No framework and no build step. The galleries use CSS columns and the hero animation uses Canvas. |
| Media | ImageKit handles media storage, CDN delivery, image resizing and video thumbnails. The site itself has no application server. |
| Data / storage | Gallery order and metadata live in `manifest.json` files inside two ImageKit folders. The browser mirrors the lists and aspect ratios in `localStorage` for instant loading. |
| Admin panel | A hidden browser-only panel for uploads, reordering and removing items from the galleries. Uploads are signed client-side with Web Crypto. |
| Deployment | Static files hosted on Cloudflare Workers. |
| Other APIs | Google Fonts (Bebas Neue, DM Sans, Space Mono), Fetch, XMLHttpRequest for upload progress, Intersection Observer, Web Crypto, `<video>`/Canvas APIs, `localStorage` and `sessionStorage`. |

## Key features

- **Single-page layout** with sections for Hero, Project Gallery, About, Services, Software & Tools, Contact, Socials and All Projects.
- **Two galleries**: a curated Project Gallery (up to 15 items) and a larger All Projects collection (up to 100 items), both rendered from ImageKit manifests.
- **Gallery caching** works across visits. The page displays saved items from `localStorage` while it checks ImageKit for updates. Saved aspect ratios keep cards in place as media loads.
- **Connection-aware media loading**: an auto quality engine checks network info, measured download speed and video stalls, then adjusts image widths, video preload and autoplay behaviour. Video renditions are currently served at source.
- **Video playback**: desktop hovers play with sound, mobile autoplays muted when a card is mostly in view, and a first tap/click unlocks sound. Videos load only near the viewport and release their source when scrolled far away.
- **Fullscreen viewer**: previous/next controls, play/pause, seek bar, volume, counter and keyboard shortcuts.
- **Hidden admin panel**: opens from a small top-right icon after login. Supports drag-and-drop or file picker uploads with progress, drag/up/down reordering and unpublishing items from the manifest for both sections.
- **Site content**: About section, five services (video editing, color grading, cinematography, motion graphics/VFX, photography), software and tools list, contact details, WhatsApp "Hire Me" button and social links.
- **Polish and accessibility**: custom desktop cursor, scroll reveal, section entrance animations, mobile menu, lazy-loaded media, `prefers-reduced-motion` styles, responsive layout, SEO meta tags, Open Graph/Twitter cards, `robots.txt`, `sitemap.xml` and a PWA manifest.

## Folder structure

```text
.
├── index.html              Main page, styles injection and ImageKit public config
├── assets/                 Logo, hero photo, about photos and section backgrounds
├── css/
│   ├── main.css            Layout, theme, hero, sections and responsive rules
│   ├── gallery.css         Masonry galleries, video cards and fullscreen viewer
│   └── admin.css           Hidden admin login and upload panel styles
├── js/
│   ├── 00-net-quality.js   Connection-aware quality tiers
│   ├── 01-cursor-init.js   Desktop custom cursor setup
│   ├── 02-interactions.js  Hero canvas, scroll reveal, mobile menu and nav state
│   ├── 04-gallery-video.js Video previews, lazy loading, memory release and fullscreen viewer
│   ├── 05-media-engine.js  ImageKit manifests, cards, uploads and gallery cache
│   └── 06-admin.js         Hidden admin login, upload panel and reorder/delete UI
├── Page_Preview/           Screenshots used in this README
├── robots.txt              Crawler rules
├── sitemap.xml             Page URLs for crawlers
└── site.webmanifest        PWA name, icon and display settings
```

Generated and local-only folders are not part of the repo. The site runs without `node_modules` or a build tool.

## Configuration

There are no environment variables or `.env` files. The ImageKit URL endpoint, public key, folder names and manifest URLs are set in the `media-ik-config` script block inside `index.html`. The public site reads the manifests without any credentials.

## Demo and maintenance

The public demo is for viewing the portfolio. There is no separate test gallery or
guest admin account. Removing an item from a gallery hides it from the site and
leaves the original file in ImageKit.

**Upload security.** The current version signs uploads in the browser. A browser
login alone cannot protect a private key. Move signing to an authenticated server
endpoint and rotate any private key previously shipped to the browser.
See [ImageKit’s upload guidance](https://imagekit.io/docs/integration/javascript).

**Site address.** The demo runs on Cloudflare Workers. The canonical URL, social
preview tags, sitemap and crawler settings still refer to the earlier Vercel domain.

## Screenshots

Screenshots stored in `Page_Preview/`:

### Desktop home

![Laxt Line Studio homepage on desktop](Page_Preview/desktop-home.png)

### Project Gallery

![Project Gallery with three columns of media cards](Page_Preview/desktop-gallery.png)

### Mobile home

![Laxt Line Studio homepage on mobile](Page_Preview/mobile-home.png)

## How the gallery handles video

Pausing a video leaves its source attached. As visitors scroll, the gallery loads
previews near the screen and removes the source from videos farther away. This
keeps the browser from loading every video on the page at once.

## Original developer

[Suryakanta Pradhan](https://github.com/laxtline) · [LinkedIn](https://www.linkedin.com/in/suryakanta-pradhan-b4179b27a/) · [Email](mailto:suryakant321pradhan@gmail.com)
