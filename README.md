# Listing Lab — Clothing Listing Generator

A streetwear-focused web app that creates product titles, hype-style descriptions, smart price ranges, Instagram captions, and DM sales pitches.

**No coding experience required** — just HTML, CSS, and JavaScript (the building blocks of websites).

## Features

- Product image upload with preview
- Smarter price ranges based on brand tier (hype / streetwear / standard) and condition
- Copy button on every output section
- Dark mode toggle (remembers your choice)
- Streetwear & resale-tailored copy
- Instagram DM sales pitch generator

## What's in this folder?

| File | What it does |
|------|----------------|
| `index.html` | The page structure: form fields and output areas |
| `styles.css` | Colors, fonts, and layout |
| `script.js` | Builds the listing when you click the button |
| `README.md` | This guide |

## How to run it locally

### Option A — Easiest (no terminal)

1. Open File Explorer and go to this folder: `listing-generator`
2. Double-click **`index.html`**
3. It opens in your default browser (Chrome, Edge, etc.)
4. Fill in the form and click **Generate Listing**

### Option B — Using the terminal (recommended for learning)

**Step 1 — Open a terminal in this folder**

- In Cursor: **Terminal → New Terminal** (or press `` Ctrl+` ``)
- Or in File Explorer: click the address bar, type `cmd`, press Enter

**Step 2 — Go to the project folder** (if you're not already there)

```powershell
cd C:\Users\assad\listing-generator
```

**Step 3 — Start a local web server**

Pick **one** of these, depending on what you have installed:

#### If you have Python (common on Windows)

```powershell
python -m http.server 8000
```

Then open in your browser: **http://localhost:8000**

#### If you have Node.js

```powershell
npx --yes serve .
```

Then open the URL it prints (usually **http://localhost:3000**).

**Step 4 — Stop the server**

In the terminal, press **Ctrl + C**.

## How to use the app

1. Enter **Brand**, **Item type**, **Size**, and **Condition**
2. Click **Generate Listing**
3. Click any output box to **copy** that text
4. Paste into Depop, eBay, Poshmark, Instagram, etc.

## Customize it

- **Change colors**: edit `styles.css` (look for `#6b4ce6` — the purple accent)
- **Change prices**: edit the `basePrices` object in `script.js`
- **Add item types**: add `<option>` lines in `index.html` and a price in `script.js`

## Next steps (when you're ready)

- Learn HTML basics: [MDN HTML](https://developer.mozilla.org/en-US/docs/Learn/HTML)
- Learn CSS: [MDN CSS](https://developer.mozilla.org/en-US/docs/Learn/CSS)
- Learn JavaScript: [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Learn/JavaScript)

Happy selling!

## Deploy to the internet (Vercel)

For a full step-by-step guide (GitHub + Vercel + shareable link), see **[DEPLOY.md](DEPLOY.md)**.

Quick summary:

1. Save `index.html`, `styles.css`, `script.js`, `vercel.json`, `.gitignore`
2. Push the folder to a GitHub repository
3. Import that repo on [vercel.com](https://vercel.com) → Deploy
4. Use the `https://your-project.vercel.app` link Vercel gives you
