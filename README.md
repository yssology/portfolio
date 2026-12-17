# Alyssa Alexandra Lee — portfolio

My personal portfolio: experience, selected work in energy price forecasting and trading dashboards, projects, skills, certifications and a contact form.

| Folder | What it is |
| --- | --- |
| `web/` | Next.js 16 (App Router, React 19, TypeScript). Renders the site and the contact form. |
| `api/` | Hono on Node.js (TypeScript). Serves the portfolio content and receives contact messages. |

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
cp api/.env.example api/.env
cp web/.env.example web/.env.local
npm run dev
```

- Site: http://localhost:3000
- API: http://localhost:4000/api/profile

## Edit the content

Everything on the page (jobs, projects, certifications, skills) lives in `api/src/content.ts`. Change it there and restart the API; the site picks it up within 5 minutes, or right away after restarting the web app.

## API

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/health` | Returns `{ "ok": true }` |
| GET | `/api/profile` | Returns all portfolio content |
| POST | `/api/contact` | Takes `{ name, email, message }`, validates it, and saves it |

Contact messages are appended to `api/data/messages.jsonl`. To also get each one by email, fill in the `SMTP_*` and `CONTACT_TO` settings in `api/.env` (for Gmail, use an app password). Each visitor can send up to 5 messages every 10 minutes, and a hidden field filters out most bots.

## Deploy on Vercel

Create two Vercel projects from this repo:

1. **API**: Root Directory `api` (Vercel detects Hono). Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `CONTACT_TO` so contact messages reach your inbox; Vercel can't save them to a file. Without SMTP they only appear in the deployment's logs.
2. **Site**: Root Directory `web` (Vercel detects Next.js). Set `API_URL` and `NEXT_PUBLIC_API_URL` to the API's address.
3. Back in the API project, set `WEB_ORIGIN` to the site's address and redeploy, so the contact form is allowed to call the API.

GitHub Pages can't host this version, because the site needs a Node server.
