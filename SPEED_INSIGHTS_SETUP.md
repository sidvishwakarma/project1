# Vercel Speed Insights Setup

This project has been configured to use Vercel Speed Insights for real-time performance monitoring.

## What was added

1. **Script Tag** - Added the Speed Insights script to `index.html`:
   ```html
   <script defer src="/_vercel/speed-insights/script.js"></script>
   ```

2. **Package.json** - Created package.json to document the project setup

## How it works

The Speed Insights script (`/_vercel/speed-insights/script.js`) is automatically served by Vercel when:

1. Speed Insights is enabled in your Vercel project dashboard
2. The project is deployed to Vercel

The script will:
- Track Core Web Vitals (LCP, FID, CLS, TTFB, INP)
- Send performance data to your Vercel dashboard
- Only track in production (not in development)

## Enable Speed Insights

To start collecting metrics:

1. Go to your Vercel project dashboard
2. Navigate to "Speed Insights" tab
3. Click "Enable Speed Insights"
4. Deploy this project to Vercel

After deployment and user visits, you'll see performance data in your Vercel dashboard.

## Local Development

Speed Insights only works in production. During local development, the script will not track any data.

To test locally with a production-like environment:
```bash
npm run dev
```

## Deployment

Deploy to Vercel:
```bash
npm run deploy
```

Or connect your Git repository for automatic deployments.

## Documentation

- [Speed Insights Quickstart](https://vercel.com/docs/speed-insights/quickstart)
- [Speed Insights Documentation](https://vercel.com/docs/speed-insights)
