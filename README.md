# Bangmetric website — frontend only

This is the frontend of bangmetric.com: pages, components, styles and assets.
Server code (API routes, admin area, database, email) is not included, and no
environment variables are needed.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm install`, not `npm ci`.

## Pages

| Route | Folder |
| --- | --- |
| `/` (home) | `app/page.tsx` |
| `/services` | `app/services/` |
| `/aboutUs` | `app/aboutUs/` |
| `/careers`, `/join` | `app/careers/`, `app/join/` |
| `/company` (Life at Bangmetric) | `app/company/` |
| `/resources` | `app/resources/` |
| `/customer`, `/it`, `/zurich`, `/policy` | matching folders in `app/` |
| Service landing pages: ITOM, HRSD, SPM, SAM, HAM, IRM, TPRM | `app/(landing)/<page-name>/` |

Shared pieces live in `components/` and `components/landing/`.

## Expected locally (not bugs)

These parts load data from the server, which is not in this copy:

- Careers job list and job description (`/careers`, `/join`)
- Job application form and CV upload (`/join`)
- News & events on `/resources`
- "Get in touch" contact form

They will show empty or show an error when submitted. Build the UI around this, and
keep the existing `fetch("/api/...")` calls and the data shape they use as they are.

## Handing work back

This copy has no git history. Make a baseline commit first, then send a patch:

```bash
git init -b main && git add -A && git commit -m "baseline"
git checkout -b <your-change>
# ...edit...
git commit -am "describe the change"
git format-patch main --stdout > changes.patch
```
