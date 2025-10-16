# DAWN Sunray Tracker - Netlify Deployment Guide

## ✅ Auto-Updating from Google Sheets

Your app now **automatically fetches data from Google Sheets** - no redeployment needed when you update your spreadsheet!

The app uses Netlify serverless functions to fetch live data from your Google Sheet every time someone visits the site, and the frontend auto-refreshes every 30 seconds.

---

## Quick Deployment Options

### Option 1: Deploy via GitHub (Recommended)

This is the easiest way to deploy and enables automatic updates:

1. **Push your project to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/dawn-sunray-tracker.git
   git push -u origin main
   ```

2. **Deploy to Netlify**:
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Netlify will auto-detect the settings from `netlify.toml`
   - Click "Deploy site"

3. **Done!** Your site is live and will auto-update when you:
   - Update the Google Sheet (changes appear immediately)
   - Push code changes to GitHub (Netlify rebuilds automatically)

---

### Option 2: Deploy via Netlify CLI

For quick deployment from your local machine:

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

4. **Follow the prompts**:
   - Choose "Create & configure a new site" (first time)
   - Or select existing site (for updates)

---

## ⚠️ Important: Serverless Functions Requirement

This app requires **Netlify serverless functions** to fetch Google Sheets data. Functions are only available with:
- **Git-connected deployments** (Option 1 - GitHub)
- **Netlify CLI deployments** (Option 2)

❌ **Manual drag-and-drop uploads do NOT support serverless functions** and will result in a broken app with no API.

---

## How It Works

### Serverless Architecture

- **Frontend**: Static files served from Netlify CDN
- **Backend API**: Netlify serverless function (`/.netlify/functions/api`)
- **Data Source**: Live Google Sheets via CSV export
- **Auto-refresh**: Frontend refetches data every 30 seconds

### Google Sheets Integration

The app fetches from Google Sheet ID: `1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s`

**To update data:**
1. Edit your Google Sheet directly
2. Changes appear on the website automatically (no redeployment needed!)
3. Frontend users see updates within 30 seconds

**To change the Google Sheet source:**
1. Edit `netlify/functions/api.ts`
2. Update `GOOGLE_SHEET_ID` constant
3. Redeploy (Git push or CLI deploy)

---

## Configuration Files

Your app includes these Netlify-specific files:

### `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = "dist/public"
  functions = "netlify/functions"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/api/:splat"
  status = 200
```

### `netlify/functions/api.ts`
Serverless function that fetches Google Sheets data

---

## Testing Locally

Test the full serverless experience locally:

```bash
# Install Netlify CLI (if not already installed)
npm install -g netlify-cli

# Run local dev server with serverless functions
netlify dev
```

Your app runs at `http://localhost:8888` with full serverless function support!

---

## Troubleshooting

### Functions not working
- Check `netlify/functions/api.ts` exists
- Verify `netlify.toml` has correct functions path
- Check Netlify build logs for errors

### Data not updating
- Verify Google Sheet is publicly accessible
- Check Sheet ID in `netlify/functions/api.ts`
- Check browser console for API errors

### Build fails
- Run `npm run build` locally first
- Check Node.js version (18+ recommended)
- Verify all dependencies are in `package.json`

---

## Environment Variables

No environment variables needed! The app uses a public Google Sheet CSV export.

If you need to add secrets later:
1. Go to Netlify dashboard
2. Site settings → Environment variables
3. Add variables
4. Redeploy

---

## Support

- **Netlify Docs**: https://docs.netlify.com
- **Netlify Functions**: https://docs.netlify.com/functions/overview/
- **Project Issues**: Check your repository issues or Replit project

---

## Summary

✅ **Data updates automatically** from Google Sheets  
✅ **No redeployment** needed for spreadsheet changes  
✅ **Serverless architecture** - scales automatically  
✅ **Free tier friendly** - 125K function calls/month included  
✅ **Fast global CDN** - instant page loads worldwide
