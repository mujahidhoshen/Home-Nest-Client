# Security Guidelines

## Authentication Security

### Password Requirements
- Minimum 6 characters
- Mix of uppercase and lowercase
- Include numbers
- Include special characters

### Token Management
- Store tokens securely
- Use httpOnly cookies when possible
- Refresh tokens regularly
- Clear on logout

## Data Protection

### Input Validation
- Always validate user input
- Sanitize data before display
- Use type checking

### Output Encoding
- Escape HTML entities
- Encode special characters
- Use trusted libraries

## API Security

### CORS Configuration
- Whitelist allowed origins
- Validate request headers
- Implement proper CSRF protection

### Rate Limiting
- Prevent brute force attacks
- Throttle API calls
- Implement backoff strategies

## Environment Variables

Never commit:
- API keys
- Database credentials
- Authentication tokens
- Private keys

Use `.env` files:
```env
VITE_API_URL=https://api.example.com
VITE_FIREBASE_API_KEY=xxx
```

## XSS Prevention

- Use React's built-in escaping
- Avoid dangerouslySetInnerHTML
- Validate URLs before using
- Use Content Security Policy

## CSRF Protection

- Validate request origins
- Use CSRF tokens
- Implement SameSite cookies
- Validate referer headers

## SSL/TLS

- Always use HTTPS
- Use strong ciphers
- Keep certificates updated
- Implement HSTS

## Dependency Security

```bash
npm audit
npm audit fix
npm audit fix --force
```

## Regular Security Audits

- Check dependencies regularly
- Monitor security advisories
- Update packages promptly
- Test security measures
