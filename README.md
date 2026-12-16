# Laxt Line Studio

I built a portfolio site for my video edits, photos and design work. It has two galleries that pull from ImageKit, so I can update the work on display without editing the page markup.

## Why I built this

I wanted one place to share my work and a reason to get better at plain JavaScript. Building a gallery around my own clips gave me a real problem to solve. I wanted people to be able to scroll through the work without their browser trying to load every video at once.

## Live demo

[Open Laxt Line Studio](https://laxtline.suryakant321pradhan.workers.dev/)

## Tech stack

| Area | What I used |
| --- | --- |
| Frontend | HTML, CSS and vanilla JavaScript. I used CSS columns for the gallery and Canvas for the hero animation. |
| Backend | I use ImageKit for media storage, delivery and uploads. The site has no application server. |
| Database | I store the gallery order and metadata in JSON manifests on ImageKit and cache them in the browser with `localStorage`. |
| Deployment | Cloudflare Workers serves the live static site. |
| Other tools and libraries | Google Fonts (Bebas Neue, DM Sans and Space Mono), Fetch, Intersection Observer, Web Crypto and XMLHttpRequest for upload progress. I used browser APIs directly. |

## Key features

- I show selected work in Project Gallery and the larger collection in All Projects.
- I cache the gallery lists so returning visitors can see their last loaded gallery while fresh data arrives.
- I load videos near the viewport and release their buffers when they move well out of view.
- I adjust image and poster sizes and video preload based on the connection.
- I added a fullscreen viewer with previous and next controls, a seek bar, volume and keyboard shortcuts.
- I built a browser-based media manager with uploads, progress, reordering and removal from the gallery.
- I added a mobile menu and reduced-motion styles for the page animations.

## Folder structure

```text
.
├── index.html              Main page and public gallery settings
├── assets/                 Logo, photos and section backgrounds
├── css/                    Site, gallery and media manager styles
│   ├── main.css
│   ├── gallery.css
│   └── admin.css
├── js/                     Page interactions, playback and gallery data
│   ├── 00-net-quality.js   Connection-based media loading settings
│   ├── 01-cursor-init.js   Desktop cursor setup
│   ├── 02-interactions.js  Hero animation, mobile menu and scroll effects
│   ├── 04-gallery-video.js Video previews and fullscreen viewer
│   ├── 05-media-engine.js  ImageKit manifests, cards and uploads
│   └── 06-admin.js         Media manager and its sign-in screen
├── robots.txt              Crawler rules
├── sitemap.xml             Page URLs for crawlers
└── site.webmanifest        Site name, icon and home-screen settings
```

I left Git’s `.git` metadata and local tooling out of the tree. The website runs without `node_modules`, `__pycache__` or a virtual environment.

## How to run locally

1. Install Git and Python 3 if you don’t have them. You’ll also need a browser and an internet connection to load the gallery media.
2. Clone the repo and open its folder.

   ```bash
   git clone https://github.com/laxtline/Laxt-line-Studio-Official.git
   cd Laxt-line-Studio-Official
   ```
3. Start the local server. I don’t use a package install or build step for this site.

   ```bash
   python -m http.server 8000
   ```
4. Open [localhost:8000](http://localhost:8000). On Windows, you can also run `py -m http.server 8000` if you have the Python launcher.

## Environment variables

I don’t use environment variables in this static build, so there’s no `.env` or `.env.example` to copy. The public ImageKit delivery URL and the two gallery manifest paths are set in `index.html`. You can run the public gallery with the existing settings.

## Demo access

I use the live site as the public demo. The media manager has a browser-only sign-in and shares the live gallery, so there is no separate demo account. The current upload flow is a prototype with client-side signing. For a production setup I would move private-key handling and upload signing to a server.

## Screenshots

I saved these previews in my local project folder.

### Desktop home

![Laxt Line Studio homepage on desktop](Page_Preview/desktop-home.png)

### Project Gallery

![Project Gallery with three columns of media cards](Page_Preview/desktop-gallery.png)

### Mobile home

![Laxt Line Studio homepage on mobile](Page_Preview/mobile-home.png)

## What I learned

I learned that loading a video and playing it are two different things to manage. Pausing a preview still leaves its source attached. Once I separated loading, playing and releasing the source, it was easier to decide what the browser should do when someone scrolls through the gallery.

## Contributors

I’m [laxtline](https://github.com/laxtline). I also credit [Lang00112](https://github.com/Lang00112) here.

## Contact

You can reach me on [LinkedIn](https://www.linkedin.com/in/suryakanta-pradhan-b4179b27a/) or by email at [suryakant321pradhan@gmail.com](mailto:suryakant321pradhan@gmail.com).
