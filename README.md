# S Interiors

A mobile-first luxury interior design portfolio built with Next.js, React, TypeScript and Tailwind CSS.

## Edit the important details first

Open:

- `data/site.ts` — company name, phone, email, Instagram, WhatsApp and canonical URL.
- `data/projects.ts` — all project titles, categories, descriptions and image URLs.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Next.js.

## Production build

```bash
npm run build
npm run start
```

## Deployment

The project is structured for modern serverless/static-friendly hosting such as Vercel.

## Form

The enquiry form is intentionally frontend-only. It validates fields and shows a success state, but does not claim to send data anywhere. Connect `components/EnquiryForm.tsx` to a form provider or API when you are ready.

## Images

The starter uses Unsplash image URLs as temporary editorial placeholders. Replace them in `data/projects.ts` with licensed project photography before launch.

## Notes

- No database
- No authentication
- No admin dashboard
- No unnecessary backend infrastructure
- Reduced-motion support
- Semantic headings and form labels
- Responsive image sizing and lazy loading
- Portfolio filters without page reload
- Dedicated project detail pages
