# Deployment Guide

## Build Process

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment Options

### Vercel Deployment

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_API_URL`
5. Deploy

### Netlify Deployment

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Create new site from Git
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Add environment variables
7. Deploy

### Docker Deployment

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "preview"]
```

```bash
docker build -t homenest-client .
docker run -p 3000:3000 homenest-client
```

## Environment Configuration

Create a `.env.production` file for production:

```env
VITE_API_URL=https://api.homenest.com
VITE_FIREBASE_API_KEY=your_production_key
# ... other variables
```

## Performance Optimization

### Bundle Analysis

```bash
npm run build -- --analyze
```

### Lazy Loading

Routes are already lazy loaded in `App.jsx` using `React.lazy()`.

### Image Optimization

- Use WebP format where possible
- Optimize images before upload
- Use responsive image sizes

## Monitoring

### Error Tracking

Consider adding Sentry or similar error tracking service.

### Analytics

Add Google Analytics or Mixpanel for tracking user behavior.

## Health Checks

- [Uptime Robot](https://uptimerobot.com) - Monitor site availability
- [LogRocket](https://logrocket.com) - Session replay and debugging

## Database Backups

Ensure regular backups of Firebase data:
- Enable automated backups
- Test restore procedures
- Keep backup history

## Security

- Keep dependencies updated: `npm audit`
- Use HTTPS for all connections
- Implement rate limiting on backend
- Validate all user inputs
