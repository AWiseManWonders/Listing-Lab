# Deploy Listing Lab to Vercel (beginner guide)

Listing Lab is a **static website** (HTML + CSS + JavaScript). No database, no server code. Vercel hosts it for free and gives you a public link.

---

## 1. What files need to be saved

Make sure these files exist in your project folder (`listing-generator`):

| File | Required? | Purpose |
|------|-----------|---------|
| `index.html` | **Yes** | The app page |
| `styles.css` | **Yes** | Styling |
| `script.js` | **Yes** | App logic |
| `vercel.json` | Recommended | Tells Vercel how to serve the site |
| `.gitignore` | Recommended | Keeps junk/secret files off GitHub |
| `README.md` | Optional | Project notes |
| `DEPLOY.md` | Optional | This guide |

You do **not** need Node.js, npm, or a build step for this project.

**Do not upload:**
- `.env` files (API keys)
- `.vercel` folder (created after you deploy locally)

---

## 2. Upload the project to GitHub

### A. Create a GitHub account (if you don’t have one)

1. Go to [https://github.com](https://github.com)
2. Sign up (free)

### B. Create a new empty repository on GitHub

1. Click the **+** (top right) → **New repository**
2. Name it something like: `listing-lab`
3. Leave it **Public** (easier for free hosting)
4. **Do not** check “Add a README” (you already have files locally)
5. Click **Create repository**
6. Keep that page open — it shows commands you can use later

### C. Put your code on GitHub (easiest: GitHub Desktop)

1. Download **GitHub Desktop**: [https://desktop.github.com](https://desktop.github.com)
2. Install and sign in with your GitHub account
3. **File → Add local repository**
4. Choose folder: `C:\Users\assad\listing-generator`
5. If it says “not a git repository”, click **create a repository** here
6. You’ll see changed files — write a summary like: `Initial Listing Lab`
7. Click **Commit to main**
8. Click **Publish repository** (or **Push origin** if already published)

Your code is now on GitHub.

### C (alternative). Using terminal only

Open PowerShell in your project folder:

```powershell
cd C:\Users\assad\listing-generator
git init
git add index.html styles.css script.js vercel.json .gitignore README.md DEPLOY.md
git commit -m "Initial Listing Lab"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/listing-lab.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `listing-lab` with your real GitHub username and repo name.

---

## 3. Connect the repo to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up / log in (choose **Continue with GitHub** — simplest)
3. Click **Add New…** → **Project**
4. Find your repo `listing-lab` → click **Import**
5. Vercel settings (important for beginners):

   | Setting | Value |
   |---------|--------|
   | Framework Preset | **Other** (or leave as detected) |
   | Root Directory | `./` (default) |
   | Build Command | **leave empty** |
   | Output Directory | `.` or leave default |

6. Click **Deploy**
7. Wait 1–2 minutes until you see **Congratulations**

---

## 4. Get your public shareable link

After deploy finishes, Vercel shows a URL like:

```text
https://listing-lab-xxxx.vercel.app
```

That is your **live site**. Anyone with the link can open it.

- **Production URL**: usually `https://your-project-name.vercel.app`
- You can copy it from the Vercel dashboard → your project → **Domains**

### Share it

Send that link in texts, bio, Discord, etc. No need for others to install anything.

### Update the site later

1. Edit files locally in Cursor
2. Save
3. Push to GitHub (GitHub Desktop: Commit → Push, or `git push`)
4. Vercel **automatically** redeploys in about a minute

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Blank page | Make sure `index.html` is in the **root** of the repo, not inside a subfolder |
| Old version showing | Hard refresh: `Ctrl + F5`, or wait for Vercel deploy to finish |
| 404 on refresh | For this single-page app, `index.html` at root is enough; `vercel.json` is included |
| Git push rejected | Create the repo on GitHub first, then add `remote` with the correct URL |

---

## Quick checklist

- [ ] All required files saved in `listing-generator`
- [ ] Repo on GitHub (public)
- [ ] Vercel project imported from GitHub
- [ ] Deploy succeeded
- [ ] Copied the `.vercel.app` link and tested in browser

Done — Listing Lab is live.
