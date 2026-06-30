# Deploy the public test to Vercel

This build is prepared for a limited public test with family and friends.

## What is already configured

- Node.js is pinned to `24.x` in `package.json` and `.nvmrc`.
- Search-engine indexing is disabled through page metadata, `robots.txt`, and an `X-Robots-Tag` header.
- No environment variables, database, Supabase project, or email service are required.
- Quote-test details remain in the visitor's browser and are not submitted.
- The built-in feedback form uses the device share menu when available and otherwise copies a report to the clipboard.

## Deploy through GitHub

From this project folder:

```bash
git init
git add .
git commit -m "Prepare website planner public test"
git branch -M main
```

Create an empty repository on GitHub, then connect and push it:

```bash
git remote add origin https://github.com/YOUR-USERNAME/birdbrain-website-planner.git
git push -u origin main
```

In Vercel:

1. Choose **Add New → Project**.
2. Import the GitHub repository.
3. Confirm that Vercel detects **Next.js**.
4. Keep the root directory as `./`.
5. Keep the build command as `npm run build`.
6. Select **Node.js 24.x** in Project Settings if Vercel does not select it automatically.
7. Deploy.

No environment variables should be added for this test build.

## Before sharing the URL

Open the Vercel deployment and test:

- Swedish and English
- Light and dark mode
- Phone, tablet, and desktop layouts
- The estimate drawer with mouse, touch, and a short browser window
- Standard and complex pricing
- VAT on and off
- Shared plan links
- The local quote-flow preview
- The feedback form and device share/copy behavior

## Important limitation

`robots.txt` and noindex headers reduce accidental discovery but are not passwords. Anyone with the URL can open the test. Do not enter sensitive information into the test forms.

Remove the noindex restrictions when the planner is ready to become part of the production Birdbrain IT website.
