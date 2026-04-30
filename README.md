# JLi Studio — Portfolio

Personal site for **JLi Studio**, built with **Next.js** and exported as **fully static** HTML, CSS, and JavaScript. There is **no Node.js runtime** on the server: Hostinger shared hosting only needs the contents of the `out` folder after you build on your computer.

## Prerequisites

- **Node.js** 18.x or newer ([nodejs.org](https://nodejs.org))
- npm (comes with Node)

## Run locally (development)

From this project directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Press `Ctrl+C` in the terminal to stop the dev server.

## Production build (static export)

This repo uses `output: 'export'` in `next.config.js`. Running the build **does not** start a server; it only generates files.

```bash
npm install
npm run build
```

When the command finishes, upload the **`out`** directory’s **contents** to your host (see below). The `out` folder contains plain `index.html`, other `.html` pages, a `_next` folder with JS/CSS, and assets — suitable for **any static host**, including Hostinger shared hosting **without Node.js**.

To preview the static output locally (optional):

```bash
npx serve out
```

## Deploy to Hostinger (shared hosting, no Node)

### Option A — File Manager

1. Run `npm run build` on your machine so the `out` folder is up to date.
2. Log in to **Hostinger hPanel**.
3. Open **Files → File Manager**.
4. Go to **`public_html`** (or the folder for your domain / subdomain).
5. **Upload** everything **inside** your local `out` folder:
   - You want `index.html` at the root of `public_html` for the main domain.
   - Include the **`_next`** folder and any other files Next generated next to `index.html`.
6. If you are replacing an old site, delete or overwrite old files first to avoid mixed versions.

### Option B — FTP or SFTP

1. Run `npm run build` locally.
2. In hPanel, note your **FTP/SFTP** host, username, and password (often under **FTP Accounts**).
3. Connect with a client such as **FileZilla** or **WinSCP**.
4. Navigate to **`public_html`** on the server.
5. Upload **all files and folders** from your local **`out`** directory into `public_html` (same layout as locally: `index.html`, `_next`, etc.).

### After upload

- Visit your domain. Clear browser cache or try a private window if you see an old version.
- No server process or Node app needs to run on Hostinger for this site.

## Configuration notes

- **`next.config.js`**: `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true` — all compatible with static hosting.
- **WhatsApp number** and display string: edit `lib/site-config.ts`.
- **Projects:** Crown & Steel has a live Vercel URL; Café Lumen links to GitHub until the Vercel demo is deployed — then add `liveUrl` in `app/projects/page.tsx`.

## Repository

GitHub: [https://github.com/J0ngLi/Portfolio](https://github.com/J0ngLi/Portfolio)
