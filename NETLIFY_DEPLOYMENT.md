# DAWN Sunray Tracker - Netlify Deployment Guide

## Quick Deployment

1. **Download the deployment package**: `dawn-sunray-tracker-netlify.zip`

2. **Deploy to Netlify**:
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `dawn-sunray-tracker-netlify.zip` file
   - Your site will be live in seconds!

## Weekly CSV Updates

### Option 1: Manual Redeploy (Current Setup)

To update the leaderboard data weekly:

1. **Update the CSV file**:
   - Replace `attached_assets/DAWN_Sun_Rays_Leaderboard - Leaderboard (1)_1760150789840.csv` with your new CSV
   - Keep the same CSV format (Discord Name, Sun Rays columns)

2. **Rebuild the project**:
   ```bash
   npm run build
   ```

3. **Create new deployment package**:
   ```bash
   cd dist/public && zip -r ../../dawn-sunray-tracker-netlify.zip . && cd ../..
   ```

4. **Redeploy to Netlify**:
   - Download the new `dawn-sunray-tracker-netlify.zip`
   - Drag and drop to Netlify (it will update your existing site)

### Option 2: Automated Deploys (Recommended)

For automatic weekly updates without manual redeployment:

1. **Connect your Replit to GitHub**
2. **Link GitHub repository to Netlify**
3. **Set up Netlify build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist/public`
4. **Update CSV weekly in your GitHub repo**
5. Netlify will automatically rebuild and deploy!

## Tier System

The app now includes **6 tiers** with cascading logic:

- **Keeper of the Flame** (25+ sun rays) - appears in all 5 lower tiers too
- **Luminary** (20+ sun rays) - appears in 4 lower tiers
- **Architect** (15+ sun rays) - appears in 3 lower tiers  
- **Beacon** (10+ sun rays) - appears in 2 lower tiers
- **Trailblazer** (5+ sun rays) - appears in this tier only
- **Newcomer** (1-4 sun rays) - exclusive tier

## Support

For issues or questions, check your Replit project or contact support.
