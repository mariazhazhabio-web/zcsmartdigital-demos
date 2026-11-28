# ZC Smart Digital website

The complete source of https://zcsmartdigital.com: home page, eight service pages, privacy page and the portfolio demos
under `demos/`. Everything is plain, framework-free HTML, CSS and JavaScript with no build step, served as static assets
by Cloudflare Workers.

## What's inside

| Path | What it is |
|---|---|
| `index.html`, `services/`, `privacy.html`, `404.html` | Marketing site: responsive layout, accessible navigation, contact form, video modal, SEO metadata and JSON-LD |
| `assets/js/site-config.js` | Editable business settings (contact details, booking link, form endpoint, pricing, intro video) |
| `assets/js/main.js` | Site behaviour: portfolio filters, branded video player, contact form, canvas globe |
| `demos/real-estate-listing/` | Listing site with filters, property detail and inquiry form; leads saved in `localStorage` |
| `demos/lead-to-crm/` | Inquiry → contact → deal workflow with de-duplication and simulated email previews |
| `demos/ai-lead-assistant/` | Chatbot with a Naive Bayes intent classifier and a logistic-regression lead scorer, both trained in the browser |
| `demos/booking-app/` | Mobile-first booking flow with overlap protection in Philippine time |
| `demos/northlight-care/` | Healthcare brand concept with a working booking flow and patient, clinician and admin dashboards |
| `demos/marketing-dashboard/` | Campaign dashboard over a CSV dataset: filters, KPIs, sortable table, filtered CSV download |
| `demos/social-media-campaign/`, `demos/ai-explainer-video/` | Creative work (SVG/PNG campaign set, captioned video) |

All demos are fictional, use sample data, and never send real messages.

## Quality checks (28 Nov 2026)

- No horizontal scrolling at 320, 375 and 768 px on the home page, a service page, the privacy page and every demo.
- Scripted accessibility checks pass on every page: `lang`, image `alt` text, form labels, accessible button and link
  names, one `<h1>`, no skipped heading levels, a `<main>` landmark, no duplicate ids.
- Security headers in `_headers`: `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, HSTS.

## Preview locally

```powershell
python -m http.server 8765
```

Then open http://localhost:8765/. Links are root-relative (`/demos/...`), so serve from this folder rather than opening files directly.

## Publish

```powershell
.\deploy.ps1
```

Run `.\deploy.ps1 -DryRun` first to check without uploading. You need to be logged in to Cloudflare once with `npx wrangler login`.

The site is served by two Cloudflare workers, and the script updates both:

| Worker | Serves |
|---|---|
| `blue-hill-dc43` | `/` and `/demos/*` (zone routes on zcsmartdigital.com and www) |
| `yellow-smoke-77ca` | everything else (custom domain) |

Each upload replaces all files of that worker, so always publish from this complete folder. The script first copies just the website files into `.wrangler\site` (no git data, deploy settings or this README) and uploads that. New files are included even before you commit them; anything in `.gitignore` is left out. Security headers live in `_headers`.

To undo a publish, open the worker in the Cloudflare dashboard → Deployments and roll back to the previous version.

## Notes

- Cloudflare Web Analytics adds its script to pages automatically. Don't paste it into the HTML, or it loads twice.
- The "Watch Intro" button stays hidden until `introVideo` is set in `assets/js/site-config.js`. Upload the video to `assets/video/` first, then set the path.
- The contact form needs a delivery service (Web3Forms or Formspree, see `site-config.js`). Until `form.endpoint` is set, submitting opens the visitor's email app with their message already filled in.
