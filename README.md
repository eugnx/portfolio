# Eugene Mahaso — Portfolio

A Next.js App Router portfolio showcasing software engineering projects, technical skills, experience and placement availability.

Live site: https://eugenemahaso.vercel.app/

## Development

Use Node.js 20.9+ and npm.

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Open http://localhost:3000.

## Content

- `src/data/content.ts`: profile, project case studies, status, skills and experience.
- `src/app/projects/[slug]/page.tsx`: static project detail pages.
- CV requests use the existing public portfolio email address. Add a downloadable PDF only after the owner approves public distribution.
- `public/avatar-still.webp` and `public/avatar-wave.webp`: compressed avatar assets. Motion is opt-in.
- `public/*-motors.webp`, `public/task-manager.webp`, `public/solarbright.webp`: screenshots of live project pages.

Only add public repositories to project links, and label work in progress honestly. Screenshots depict the live demo interfaces rather than simulated results.

## Contact

The contact form uses Web3Forms when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is configured; see `.env.local.example`. Otherwise, visitors can use the direct email link.

## Deployment

Deploy the project on Vercel using the Next.js preset. Check the preview deployment before merging to the production branch. The app provides project-specific metadata, an Open Graph image, robots.txt and sitemap.xml.
