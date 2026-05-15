# Performance Optimization Guide

## Code Splitting

Routes are automatically code-split using React.lazy():

```javascript
const Home = lazy(() => import("./pages/Home.jsx"));
```

## Image Optimization

### Guidelines
- Optimize images before upload
- Use responsive image sizes
- Consider WebP format

### Tools
- TinyPNG/TinyJPG - Image compression
- ImageOptim - Batch optimization
- Squoosh - Online tool

## Bundle Analysis

```bash
npm run build -- --analyze
```

## Performance Metrics

### Core Web Vitals
- **LCP (Largest Contentful Paint)** < 2.5s
- **FID (First Input Delay)** < 100ms
- **CLS (Cumulative Layout Shift)** < 0.1

### Tools
- Lighthouse (Chrome DevTools)
- PageSpeed Insights
- WebPageTest

## Optimization Techniques

### 1. Code Minification
- Vite handles this automatically
- Check dist/ folder after build

### 2. Tree Shaking
- Remove unused imports
- Use ES modules
- Avoid circular dependencies

### 3. Caching
- Service Worker for static assets
- Browser cache headers
- CDN configuration

### 4. Lazy Loading
- Images: Use intersection observer
- Components: React.lazy()
- Routes: Already implemented

### 5. Compression
- Enable gzip on server
- Serve pre-compressed assets
- Enable Brotli if supported

## Monitoring

### Error Tracking
- Integrate Sentry
- Track JavaScript errors
- Monitor API errors

### Performance Monitoring
- Use Web Vitals library
- Track custom metrics
- Monitor user interactions

### Analytics
- Page views
- User flow
- Conversion tracking
