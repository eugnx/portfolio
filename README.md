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

For production route checks, run `npm run build`, then `npm run start -- --port 3100` in one terminal and `npm run test:smoke` in another.

## Content

- `src/data/content.ts`: profile, project case studies, status, skills and experience.
- `src/app/projects/[slug]/page.tsx`: static project detail pages.
- `public/Eugene_Mahaso_CV.pdf`: the owner-approved public CV. Replace with an approved public-safe version when updated.
- `public/avatar-portrait.png`: the original transparent PNG avatar supplied by the owner, displayed without a frame. The portrait follows a fine pointer gently while hovered and returns to rest on pointer exit; touch and reduced-motion visitors see the still image.
- `src/components/ScrollEffects.tsx`: scroll progress and one-time section reveals; motion respects the visitor’s reduced-motion preference.
- `public/*-motors.webp`, `public/task-manager.webp`, `public/solarbright.webp`: screenshots of live project pages.

Only add public repositories to project links, and label work in progress honestly. Screenshots depict the live demo interfaces rather than simulated results.

## Contact

The contact form uses Web3Forms when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is configured; see `.env.local.example`. Otherwise, visitors can use the direct email link.

## Deployment

Deploy the project on Vercel using the Next.js preset. Check the preview deployment before merging to the production branch. The app provides project-specific metadata, an Open Graph image, robots.txt and sitemap.xml.
