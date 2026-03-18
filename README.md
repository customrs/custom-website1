# CUSTOM website deployment package for Vercel

## What this package contains
A Vite + React website prepared for deployment on Vercel.

## Before you deploy
Replace the placeholder PayPal Donate link in `src/App.jsx`:

```js
paypalDonate: 'https://www.paypal.com/donate/?hosted_button_id=YOUR_BUTTON_ID'
```

with your real PayPal Donate button URL.

## Local test
1. Install Node.js LTS.
2. Open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Deploy to Vercel
### Option 1: drag-and-drop via GitHub import workflow
1. Create a GitHub repository.
2. Upload all files from this folder.
3. Sign in to Vercel.
4. Click **Add New Project**.
5. Import the GitHub repository.
6. Click **Deploy**.

### Option 2: deploy with Vercel CLI
```bash
npm i -g vercel
vercel
```

## Domain setup for custom.rs
In Vercel project settings, add:
- `custom.rs`
- `www.custom.rs`

Then set DNS records at your domain provider:
- A record: `@` -> `76.76.21.21`
- CNAME: `www` -> `cname.vercel-dns.com`

## Editable areas
You can edit text and links in `src/App.jsx`:
- brand/contact info in `BRAND`
- EN/SR copy in `content`
- page content in `practiceAreas`
- payment items in `engagementItems`
