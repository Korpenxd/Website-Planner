# Birdbrain IT Website Planner — Public Test

A Vercel-ready public test build of the Birdbrain IT website planner for family-and-friends usability testing.

## Included

- Six-step website planning flow
- Swedish / English toggle
- Dark / light mode toggle
- Live project estimate with Standard and Complex scope
- VAT included by default, with a VAT display toggle
- Separate Birdbrain Care and third-party monthly estimates
- Plain-language explanations and interactive feature previews
- Automatic feature dependencies
- Local browser persistence
- Shareable configuration links
- Print / Save as PDF summary
- Local quote-flow preview that deliberately sends nothing
- Built-in feedback form using the device share menu or clipboard
- Responsive bottom step bar and scrollable estimate drawer

## Public-test safeguards

- A visible banner explains that this is a test version.
- Search-engine indexing is disabled in metadata, `robots.txt`, and response headers.
- Quote-test details remain in the visitor's browser.
- The built-in feedback report does not use a database or external service.
- No environment variables are required.
- Node.js is pinned to version 24.

The test URL is not password protected. Anyone with the URL can open it, so testers should not enter sensitive information.

## Run locally

Requirements:

- Node.js 24
- npm 10 or newer

```bash
nvm use
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Validate before deploying

```bash
npm run lint
npm run build
```

## Deploy to Vercel

See:

```text
VERCEL_DEPLOYMENT.md
```

The quickest route is to push this folder to a private GitHub repository and import it into Vercel. Vercel should detect Next.js automatically. No environment variables are needed.

## How feedback works

The **Give feedback** button opens a test form. The report can include:

- Clarity rating
- Pricing impression
- What worked well
- Anything confusing
- Missing options
- The current website plan
- Browser and viewport information

On supported devices, the browser opens the operating system share menu. Otherwise, the report is copied to the clipboard so the tester can paste it into a message to Adam. If both are unavailable, a text file is downloaded.

## Data and privacy in this test

The planner stores the following locally in the visitor's browser:

- Theme and language choice
- VAT preference
- Current planner configuration
- Optional quote-flow test details

Nothing is sent to Birdbrain IT, Vercel, Supabase, or an email service by the application itself. Standard Vercel hosting logs may still record normal technical request information.

## Main files

Planner interface:

```text
src/components/website-planner.tsx
```

Pricing and options:

```text
src/lib/planner-data.ts
```

Styling:

```text
src/app/globals.css
```

Search-index restrictions:

```text
src/app/layout.tsx
src/app/robots.ts
next.config.ts
```

## After testing

Before turning this into the commercial planner:

1. Review user feedback and recalibrate prices.
2. Replace the local quote preview with a real server-side form.
3. Add a privacy notice before collecting real contact details.
4. Connect saved plans and enquiries to Supabase or another backend.
5. Remove noindex restrictions only when the production version is ready.
