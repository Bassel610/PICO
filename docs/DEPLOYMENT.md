# 🚀 Deployment Guide

This guide covers deploying the Pico e-commerce application to various platforms, with a focus on Netlify.

## 📋 Prerequisites

- Node.js 18+ installed
- npm 9+ or yarn
- Git repository
- Netlify account (for Netlify deployment)

## 🌐 Netlify Deployment (Recommended)

### Option 1: Automatic Deployment (Git Integration)

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Click "New site from Git"
   - Choose your Git provider (GitHub, GitLab, Bitbucket)
   - Select your repository

3. **Configure Build Settings**
   Netlify will automatically detect the settings from `netlify.toml`:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"
   ```

4. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically build and deploy
   - Get your live URL: `https://your-site-name.netlify.app`

### Option 2: Manual Deployment

1. **Build the Project**
   ```bash
   npm run build:prod
   ```

2. **Deploy via Netlify CLI**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login to Netlify
   netlify login
   
   # Deploy
   netlify deploy --prod --dir=dist
   ```

3. **Deploy via Drag & Drop**
   - Build the project locally
   - Go to Netlify Dashboard
   - Drag the `dist` folder to the deploy area

### Environment Variables on Netlify

1. **Go to Site Settings**
   - Navigate to your site in Netlify Dashboard
   - Go to "Site settings" → "Environment variables"

2. **Add Variables**
   ```
   VITE_APP_NAME=Pico
   VITE_APP_VERSION=1.0.0
   VITE_API_BASE_URL=https://dummyjson.com
   VITE_ENABLE_ANALYTICS=true
   ```

## 🔧 Build Configuration

### Production Build
```bash
# Standard build
npm run build

# Production optimized build
npm run build:prod

# Build with analysis
npm run analyze
```

### Build Output
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   ├── vendor-[hash].js
│   └── mui-[hash].js
└── images/
```

### Build Optimizations
- **Code Splitting**: Vendor, MUI, and app chunks
- **Tree Shaking**: Unused code elimination
- **Minification**: Terser for JavaScript, cssnano for CSS
- **Asset Optimization**: Image compression and WebP conversion
- **Gzip Compression**: Enabled via Netlify

## 🌍 Alternative Deployment Platforms

### Vercel
1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Configuration** (`vercel.json`)
   ```json
   {
     "buildCommand": "npm run build:prod",
     "outputDirectory": "dist",
     "framework": "vite"
   }
   ```

### GitHub Pages
1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add Deploy Script**
   ```json
   {
     "scripts": {
       "deploy:gh": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy:gh
   ```

### AWS S3 + CloudFront
1. **Build the Project**
   ```bash
   npm run build:prod
   ```

2. **Upload to S3**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

3. **Invalidate CloudFront**
   ```bash
   aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
   ```

## 🔐 Security Configuration

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline' fonts.googleapis.com;
  font-src 'self' fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://dummyjson.com;
">
```

### Security Headers (Netlify)
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

## 📊 Performance Monitoring

### Lighthouse Scores (Target)
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 90+

### Bundle Analysis
```bash
# Analyze bundle size
npm run analyze

# Check bundle composition
npx vite-bundle-analyzer dist
```

### Performance Metrics
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Time to Interactive**: <3.0s
- **Cumulative Layout Shift**: <0.1

## 🐛 Troubleshooting

### Common Issues

1. **Build Fails on Netlify**
   ```bash
   # Check Node.js version
   node --version
   
   # Update netlify.toml
   [build.environment]
     NODE_VERSION = "18"
   ```

2. **Images Not Loading**
   - Ensure images are in `public/` directory
   - Check image paths are relative to public
   - Verify image formats are supported

3. **API Calls Failing**
   - Check CORS configuration
   - Verify API endpoints in environment variables
   - Test API endpoints manually

4. **Routing Issues (404 on Refresh)**
   - Ensure `_redirects` file exists
   - Check SPA redirect rules in `netlify.toml`

### Debug Mode
```bash
# Enable debug logging
VITE_DEBUG_MODE=true npm run build
```

### Error Reporting
```javascript
// Production error reporting
if (import.meta.env.PROD) {
  window.addEventListener('error', (event) => {
    // Send to error reporting service
    console.error('Production error:', event.error);
  });
}
```

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
name: Deploy to Netlify
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build:prod
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=dist
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Automated Testing
```yaml
- name: Run Tests
  run: |
    npm run test
    npm run lint
    npm run type-check
```

## 📈 Post-Deployment

### Domain Configuration
1. **Custom Domain**
   - Go to Netlify Dashboard → Domain settings
   - Add custom domain
   - Configure DNS records

2. **SSL Certificate**
   - Automatically provided by Netlify
   - Force HTTPS redirect enabled

### Analytics Setup
```javascript
// Google Analytics
if (import.meta.env.VITE_GA_ID) {
  gtag('config', import.meta.env.VITE_GA_ID);
}
```

### Monitoring
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry, LogRocket
- **Performance**: Google PageSpeed Insights
- **User Analytics**: Google Analytics, Hotjar

## 🔄 Updates & Maintenance

### Automated Updates
```bash
# Update dependencies
npm update

# Security audit
npm audit fix

# Build and test
npm run build:prod
npm run test
```

### Rollback Strategy
```bash
# Netlify rollback
netlify sites:list
netlify api listSiteDeploys --site-id=SITE_ID
netlify api restoreSiteDeploy --site-id=SITE_ID --deploy-id=DEPLOY_ID
```
