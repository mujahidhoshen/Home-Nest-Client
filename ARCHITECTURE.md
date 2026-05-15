# Architecture Overview

## Project Architecture

```
HomeNest Client
├── Authentication Layer
│   ├── Firebase Auth
│   ├── Google OAuth
│   └── AuthContext Provider
├── Business Logic Layer
│   ├── API Services
│   ├── Custom Hooks
│   └── Context Providers
├── Presentation Layer
│   ├── Pages (Route Components)
│   ├── Components
│   │   ├── Layout
│   │   ├── Property Features
│   │   └── UI Components
│   └── Styles (Tailwind)
└── Infrastructure
    ├── Routing (React Router)
    ├── Firebase Config
    └── Environment Variables
```

## Data Flow

1. **Authentication Flow**
   - User logs in via Firebase
   - AuthContext stores user state
   - Protected routes check authentication
   - User data available throughout app

2. **Property Data Flow**
   - API Service fetches from backend
   - Components consume via props
   - Local state for UI interactions
   - Updates reflected in real-time

3. **Error Handling Flow**
   - API catches errors
   - Formatted and displayed to user
   - Toast notifications for feedback

## Key Design Patterns

### Context for Global State
- AuthContext manages user authentication
- Prevents prop drilling
- Centralized auth logic

### Custom Hooks for Logic Reuse
- Encapsulate component logic
- Share behavior between components
- Clear separation of concerns

### API Service Layer
- Centralized data fetching
- Consistent error handling
- Easy to mock for testing

### Protected Routes
- Check authentication status
- Redirect unauthorized users
- Wrap sensitive features

## Performance Optimizations

### Code Splitting
- Lazy load routes with React.lazy
- Suspense boundaries for loading states
- Reduces initial bundle size

### Memoization
- React.memo for pure components
- useMemo for expensive calculations
- useCallback for stable function references

### Image Optimization
- Lazy load images
- Responsive images
- WebP format support (future)

## Security Considerations

- Firebase handles authentication security
- Protect sensitive API endpoints
- Validate user input
- Sanitize displayed data
- Secure token storage
