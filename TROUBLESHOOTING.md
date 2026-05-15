# Troubleshooting Guide

## Common Issues

### Build Errors

#### Module not found
```
Error: Cannot find module 'xyz'
```

**Solution:**
```bash
npm install
npm run build
```

#### Port already in use
```
Error: listen EADDRINUSE: address already in use :::5173
```

**Solution:**
```bash
# Kill process on port 5173 (macOS/Linux)
lsof -i :5173 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Or use different port
npm run dev -- --port 5174
```

### Firebase Issues

#### Authentication not working
- Verify Firebase credentials in `.env`
- Check Firebase project settings
- Ensure domains are whitelisted
- Check browser console for errors

#### Firestore queries returning empty
- Verify Firestore rules allow reads
- Check query parameters
- Enable debug logging in Firebase

### API Issues

#### CORS Errors
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- Check backend CORS configuration
- Verify API URL in environment variables
- Check browser security settings

#### 401 Unauthorized
- Verify authentication token is sent
- Check token expiration
- Clear localStorage and re-login

### Performance Issues

#### Slow Build Times
```bash
# Clear cache
rm -rf node_modules/.cache
npm run build
```

#### High Memory Usage
```bash
# Check bundle size
npm run build -- --analyze
```

### Development Issues

#### Hot Module Replacement (HMR) not working
```bash
# Restart dev server
npm run dev
```

#### Styles not updating
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file paths
- Verify Tailwind configuration

## Getting Help

1. Check the [troubleshooting section](#)
2. Search [GitHub Issues](https://github.com/mujahidhoshen/Home-Nest-Client/issues)
3. Ask in [GitHub Discussions](https://github.com/mujahidhoshen/Home-Nest-Client/discussions)
4. Report a new [Issue](https://github.com/mujahidhoshen/Home-Nest-Client/issues/new)

## Debug Mode

Enable debug logging:
```javascript
localStorage.setItem("DEBUG", "true");
```

This will enable verbose logging throughout the application.

## Browser DevTools

### React DevTools
- Install [React DevTools](https://react-devtools-tutorial.vercel.app/)
- Inspect component state and props
- Profile performance

### Redux DevTools
- Install [Redux DevTools](https://github.com/reduxjs/redux-devtools)
- Monitor actions and state changes

## Network Debugging

### Chrome DevTools Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Make requests and inspect
4. Check headers, payload, response

### API Testing Tools
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- `curl` command line
