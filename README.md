# Laxt Line Studio

Portfolio website for **LAXTLINE** (Laxt Line Studio), a video editor, cinematographer and photo editor. The site showcases video edits, photography and design work in two dynamic galleries powered by ImageKit.

## Why I built this

I wanted one place to share my work and a reason to get better at plain JavaScript. Building a gallery around my own clips gave me a real problem to solve: people should be able to scroll through a lot of videos without the browser trying to load every file at once.

## Live demo

[Open Laxt Line Studio](https://laxtline.suryakant321pradhan.workers.dev/)

The site is fully static and served from Cloudflare Workers. Gallery images and videos are delivered from ImageKit's CDN.

## Tech stack

| Area | What I used |
| --- | --- |
| Frontend | HTML5, CSS3 and vanilla JavaScript. No framework and no build step. I used CSS multi-column masonry for the galleries and Canvas for the hero background animation. |
| Media | ImageKit handles media storage, CDN delivery, image resizing and video thumbnails. The site itself has no application server. |
| Data / storage | Gallery order and metadata live in `manifest.json` files inside two ImageKit folders. The browser mirrors the lists and aspect ratios in `localStorage` for instant loading. |
| Admin panel | A hidden browser-only panel for uploads, reordering and removing items from the galleries. Uploads are signed client-side with Web Crypto. |
| Deployment | Static files hosted on Cloudflare Workers. |
| Other APIs | Google Fonts (Bebas Neue, DM Sans, Space Mono), Fetch, XMLHttpRequest for upload progress, Intersection Observer, Web Crypto, `<video>`/Canvas APIs, `localStorage` and `sessionStorage`. |

## Key features

- **Single-page layout** with sections for Hero, Project Gallery, About, Services, Software & Tools, Contact, Socials and All Projects.
- **Two galleries**: a curated Project Gallery (up to 15 items) and a larger All Projects collection (up to 100 items), both rendered from ImageKit manifests.
- **No-visit caching**: galleries paint immediately from a `localStorage` copy and then refresh from the manifest. Each item's aspect ratio is stored too, so cards do not jump while loading.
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

## Demo access

The live site is the public demo. The admin panel is a browser-only gate that shares the live gallery, so there is no separate demo account or guest login.

This is a static site with no backend, so the admin login only protects the UI, not the data. Upload signing happens in the browser and the ImageKit key is embedded in the site. For a real production setup, keep that key restricted to upload-only and rotate it if misused, or move signing to a small server so the private key is never shipped to the browser. Removing an item only unpublishes it from the manifest; the original file still has to be deleted from the ImageKit dashboard.

Note: the SEO files and canonical/OG URLs currently still reference an older Vercel domain. Update those if the live domain changes.

## Screenshots

Screenshots stored in `Page_Preview/`:

### Desktop home

![Laxt Line Studio homepage on desktop](Page_Preview/desktop-home.png)

### Project Gallery

![Project Gallery with three columns of media cards](Page_Preview/desktop-gallery.png)

### Mobile home

![Laxt Line Studio homepage on mobile](Page_Preview/mobile-home.png)

## What I learned

I learned that loading a video and playing it are two different things to manage. Pausing a preview still leaves its source attached. Once I separated loading, playing and releasing the source, it was easier to decide what the browser should do as someone scrolls through the gallery. I also learned how much difference caching manifests and aspect ratios in `localStorage` makes to how fast a media-heavy page feels.

## Contributors

I'm [laxtline](https://github.com/laxtline). I also credit [Lang00112](https://github.com/Lang00112) here.

## Contact

You can reach me on [LinkedIn](https://www.linkedin.com/in/suryakanta-pradhan-b4179b27a/) or by email at [suryakant321pradhan@gmail.com](mailto:suryakant321pradhan@gmail.com).
