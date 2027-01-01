# Dhanashri Mahade — Portfolio

A responsive React portfolio with Home, About, Projects, and Contact pages. It supports light and dark themes, remembers the selected theme, and adapts its navigation and content for mobile, tablet, and desktop screens.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Personal details

Contact links, GitHub usernames, and the resume URL live in `src/data.ts`. Project content is dummy data for now and can later be replaced by a backend.

The resume opens at `/resume`. Visitors can zoom the preview, download the file, or open it in a new tab. Replace the sample testimonials in `src/data.ts` with real coworker and client quotes before publishing. After the site has a domain, set `profile.siteUrl` and replace the relative URLs in `public/sitemap.xml` and `public/robots.txt` with full URLs.

## Ideas to add later

These are optional and are not part of the current site. A blog is planned separately and is not included here.

- Real project case studies with measurable results
- Certifications or course badges
- Talks, writing, or awards
- A short FAQ for hiring and collaboration
- A one-page downloadable profile in addition to the full resume

The hero photo is `src/assets/images/dhanashri.webp`, a cropped web version of `Dhanashri.HEIC` (Chrome cannot display HEIC). To change it, replace the WebP with another 4:5 image of the same name.
