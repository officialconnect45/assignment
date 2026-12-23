# Tourkatha UI Clone

**Live site:** https://assignment.statin.io

A responsive recreation of the [tourkatha.com](https://tourkatha.com/) travel website, built as a frontend assessment. The layout, colours, type and interactions follow the reference. The code, logo, written content and photo selection are new.

> This is a practice project and is not affiliated with Tourkatha. Contact details are placeholders and the forms do not send data anywhere.

## Pages

30 static pages built from shared components:

- Home, Domestic Tours, International Tours, Destinations, Packages, Experiences
- 12 destination guides and 3 package detail pages
- About, Why Choose Us, FAQ, Plan Your Trip, Contact
- Privacy, Terms, Cancellation and Refund pages

## Technology

| Tool | Used for |
| --- | --- |
| Next.js (App Router) | Pages, routing, image handling and static export |
| Tailwind CSS | All styling, with the design tokens in `src/app/globals.css` |
| Motion | Entrance animations, menus, accordions, filters and counters |
| Lenis | Smooth scrolling and smooth anchor links |
| Intersection Observer API | Scroll reveals, lazy-loaded photos, counters and the FAQ sidebar |
| Lucide React | Icons |

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/officialconnect45/assignment.git
cd assignment
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the finished website in the `out` folder |
| `npx serve out` | Previews the finished website |
| `npm run lint` | Checks the code for problems |

## Folder structure

```
src/
  app/          One folder per page, plus the root layout and global styles
  components/
    layout/     Header, menus, footer, floating buttons, smooth scrolling
    ui/         Small building blocks: Button, Photo, Reveal, Accordion...
    cards/      Destination and package cards
    home/       Sections used only on the home page
    sections/   Larger sections shared by several pages
    forms/      Trip planner, contact and newsletter forms
  data/         All text, prices, menus and FAQs
  hooks/        useInView, useActiveSection, useWishlist, useDemoForm
  lib/          Form validation and the image loader
```

## How the main parts work

- **Content and UI are separate.** Text lives in `src/data`. Adding a destination there, with its photos, creates its page, menu entry and cards.
- **Scroll animations.** `useInView` wraps the Intersection Observer API. `Reveal` uses it to start a Motion animation once.
- **Lazy loading.** `Photo` requests an image when it is within 300px of the screen. The main photo at the top of a page is preloaded instead.
- **Responsive images.** Each photo is saved as WebP in three widths and `next/image` picks the best one.
- **Search and enquiry links.** The home search and the "Enquire" buttons pass choices in the URL, and the trip planner fills itself in from them.
- **Wishlist.** Hearts are stored in `localStorage` and stay in sync between tabs.
- **Accessibility.** Keyboard-friendly menus, labelled forms, visible focus and support for reduced motion.

## Screenshots

### Desktop

| Home | Destination | Package |
| --- | --- | --- |
| ![Desktop home page](screenshots/desktop-home.jpg) | ![Desktop Kashmir page](screenshots/desktop-kashmir.jpg) | ![Desktop package page](screenshots/desktop-package.jpg) |

### Mobile

| Home | Menu | Destination |
| --- | --- | --- |
| ![Mobile home page](screenshots/mobile-home.jpg) | ![Mobile menu](screenshots/mobile-menu.png) | ![Mobile Kashmir page](screenshots/mobile-kashmir.jpg) |

More images are in the [screenshots](screenshots) folder.

## Deployment

The site is plain static files, so any web server can host it.

1. Run `npm run build`.
2. Copy the contents of `out` to `/var/www/assignment` on the server.
3. Install [deploy/nginx.conf](deploy/nginx.conf) as an nginx site, then run `sudo nginx -t && sudo systemctl reload nginx`.
4. Add HTTPS with `sudo certbot --nginx -d assignment.statin.io`.

## Credits

Photos are from Unsplash. Photographers are listed in [public/images/CREDITS.md](public/images/CREDITS.md).
