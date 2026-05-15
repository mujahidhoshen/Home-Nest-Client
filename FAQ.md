# FAQ - Frequently Asked Questions

## General

### What is HomeNest?
HomeNest is a modern property listing and management platform built with React and Vite. It allows users to browse, list, and manage properties.

### What are the system requirements?
- Node.js 22.x or higher
- npm or yarn
- A modern web browser

### How do I get started?
1. Clone the repository
2. Install dependencies with `npm install`
3. Create a `.env.local` file based on `.env.example`
4. Run `npm run dev` to start the development server

## Development

### How do I add a new page?
1. Create a new file in `src/pages/`
2. Add the route in `src/App.jsx`
3. Link to it in the navigation

### How do I create a new component?
1. Create a folder in `src/components/`
2. Create `Component.jsx` and optionally `Component.module.css`
3. Export from index.js or import directly

### How do I add a new API endpoint?
1. Add the method in `src/services/api.js`
2. Use the `request` function to make API calls
3. Add error handling

### How do I use environment variables?
```javascript
import.meta.env.VITE_YOUR_VARIABLE
```

## Firebase

### How do I set up Firebase?
1. Create a Firebase project at firebase.google.com
2. Copy your config values
3. Add them to `.env.local`

### How do I debug Firebase issues?
1. Check Firebase console for errors
2. Verify authentication is enabled
3. Check Firestore rules allow reads/writes

## Testing

### How do I run tests?
```bash
npm test
```

### How do I write a test?
See the TESTING.md file for detailed examples.

## Deployment

### How do I deploy to production?
```bash
npm run build
```

Then deploy the `dist` folder to your hosting service (Vercel, Netlify, etc.)

### How do I set up CI/CD?
See DEPLOYMENT.md for GitHub Actions examples.

## Troubleshooting

### The app won't start
Try clearing node_modules and reinstalling:
```bash
rm -rf node_modules
npm install
npm run dev
```

### Styles aren't applying
Clear browser cache or hard refresh (Ctrl+Shift+Delete)

### Firebase authentication not working
- Verify Firebase credentials in `.env.local`
- Check Firebase project settings
- Ensure domains are whitelisted

See TROUBLESHOOTING.md for more help.
