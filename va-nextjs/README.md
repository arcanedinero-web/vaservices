# VeraAssist — AI-enabled virtual assistant website

Next.js App Router, React, responsive CSS, local SVG illustrations. No paid assets, API keys or external fonts required. VeraAssist is a fictional placeholder brand.

## Run locally
Install Node.js 22 LTS (or a supported newer LTS). In this folder:

```sh
npm install
npm run dev
```
Open http://localhost:3000. For a production static build use `npm run build`; deploy the `out/` directory or use Vercel's Next.js preset. To preview the exported folder use `npx serve out` (requires installation of serve). No Next.js server is needed for the exported website.

## Deploy on Vercel
1. Extract ZIP and upload the contents of the `va-nextjs` folder to a new GitHub repository (package.json at repository root).
2. In Vercel choose Add New > Project, import the repository, select Next.js framework preset, keep standard install/build settings. Static output is configured in next.config.mjs.
3. Set environment variable `NEXT_PUBLIC_SITE_URL` to your actual HTTPS domain (no trailing slash). Deploy. If using the generated Vercel domain, set this after first deployment and redeploy.
4. Alternatively install Vercel CLI and run `npx vercel --prod` from the project folder, then configure environment and redeploy.

## Customize before publishing
- `lib/content.js`: brand, services, FAQs, articles, industries and training framework.
- `app/page.js`: homepage. `app/[slug]/page.js`: company pages. `app/services/[slug]/page.js`: service template.
- `app/globals.css`: colors and layout. `public/images/`: local placeholder illustrations.
- Contact form is a functional client-side enquiry generator with copy action, not a lead delivery system. Connect to your approved form endpoint/CRM before collecting live leads. No submissions are transmitted by this starter.
- Replace demo privacy information with a policy matching actual practices; verify claims, credentials and brand ownership. Add genuine testimonials and case studies if available.
- SEO: unique titles/descriptions, canonicals, sitemap, robots, Organization and Service JSON-LD, semantic headings and FAQ text. Set actual URL, verify Search Console/Bing, and configure consent-aware analytics separately. SEO/AEO/GEO visibility is not guaranteed.
- Static export: 22 pages (home, 9 company pages, 8 services, 4 guides). No server required.
