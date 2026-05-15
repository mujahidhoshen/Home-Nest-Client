# Code Documentation

## Component Naming Conventions

### Layout Components
- `*Layout.jsx` - Layout wrapper components
- `Header.jsx`, `Footer.jsx` - Static layout parts

### Page Components  
- `*Page.jsx` or `[Feature].jsx` - Full page components

### Feature Components
- Organize in feature folders
- Named by what they represent

### UI/Reusable Components
- Generic, reusable components
- Named by their purpose (Button, Input, Dialog, etc.)

## File Structure

```
components/
├── layout/
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── RootLayout.jsx
├── property/
│   ├── PropertyCard.jsx
│   └── PropertyForm.jsx
├── ui/
│   ├── Button.jsx
│   ├── InputField.jsx
│   ├── SelectField.jsx
│   ├── TextareaField.jsx
│   ├── LoadingSpinner.jsx
│   ├── EmptyState.jsx
│   ├── ConfirmDialog.jsx
│   ├── ReviewStars.jsx
│   └── SectionHeader.jsx
```

## Prop Naming

- Use camelCase for prop names
- Boolean props should start with `is` or `has` prefix
- Callback props should start with `on` prefix
- Use descriptive names

Example:
```jsx
<Button
  isLoading={loading}
  hasError={error}
  onClick={handleClick}
/>
```

## Component Documentation

Each component should have JSDoc comments:

```jsx
/**
 * Button component for user interactions
 * @param {string} children - Button text
 * @param {function} onClick - Click handler
 * @param {boolean} isLoading - Loading state
 * @param {string} variant - Button style variant
 */
export default function Button({ children, onClick, isLoading, variant }) {
  // ...
}
```

## Styling Guidelines

- Use Tailwind CSS utility classes
- Keep component styles localized
- Use DaisyUI components for consistent styling
- Create custom CSS only when necessary

## Error Handling

- Always handle errors gracefully
- Show user-friendly error messages
- Log errors to console in development
- Use React Toastify for notifications

## Performance

- Use React.memo for expensive components
- Implement proper key props in lists
- Lazy load routes with React.lazy
- Use useCallback for function references
