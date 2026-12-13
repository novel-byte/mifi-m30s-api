# mifi-m30s-api

Unofficial documentation for the web control API of the Kimem MiFi M30S PRO (Safaricom Ethiopia build, firmware 3.08.19).

The site covers the two HTTP routes, login and session handling, status and telemetry reads, Wi-Fi, network and APN settings, SMS and USSD, the firewall, and system actions, with a TypeScript client example.

> This is reverse-engineered and not affiliated with the vendor or any carrier. It can change with firmware. Writes can lock you out of the device, so read the safety notes before sending any.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

Static build (written to `out/`) and a local preview of it:

```bash
npm run build
npm run preview
```

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. In the repository settings, Pages must use **GitHub Actions** as its source.

## Layout

| Path | What it is |
|---|---|
| `content/docs/` | The documentation pages (MDX) |
| `app/` | Next.js routes: landing page, docs, search |
| `components/`, `lib/` | MDX components and shared layout |

Built with Next.js and [Fumadocs](https://fumadocs.dev).
