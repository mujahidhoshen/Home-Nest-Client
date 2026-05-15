# HomeNest Client - Property Listing & Management Platform

A modern React-based web application for listing and managing properties with features like authentication, property search, ratings, and more.

## Features

- ✨ **Modern UI** - Built with Tailwind CSS and DaisyUI
- 🔐 **Firebase Authentication** - Secure login with email/password and Google OAuth
- 🏠 **Property Management** - Create, update, and delete property listings
- 🔍 **Advanced Search** - Search and filter properties
- ⭐ **Property Ratings** - Rate and review properties
- 📱 **Responsive Design** - Mobile-first approach
- ✨ **Animations** - Smooth animations with Framer Motion
- 🚀 **Fast & Optimized** - Built with Vite for optimal performance

## Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + DaisyUI
- **Authentication**: Firebase Auth
- **Routing**: React Router v7
- **Animations**: Framer Motion
- **Notifications**: React Toastify
- **Carousel**: Swiper
- **Node Version**: 22.x

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (Header, Footer, RootLayout)
│   ├── property/        # Property-related components
│   └── ui/              # Reusable UI components
├── pages/               # Page components (Home, Login, Properties, etc.)
├── context/             # React Context (Authentication)
├── hooks/               # Custom React hooks
├── routes/              # Route configurations and protections
├── services/            # API services and business logic
├── utils/               # Utility functions (formatters, validators, etc.)
├── firebase/            # Firebase configuration
├── assets/              # Static assets
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── styles.css           # Global styles
```

## Getting Started

### Prerequisites

- Node.js 22.x or higher
- npm or yarn
- Firebase project setup

### Installation

1. Clone the repository
```bash
git clone https://github.com/mujahidhoshen/Home-Nest-Client.git
cd Home-Nest-Client
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your Firebase credentials and API URL

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Available Routes

- `/` - Home page
- `/properties` - All properties listing
- `/properties/:id` - Property details
- `/add-property` - Add new property (protected)
- `/my-properties` - User's properties (protected)
- `/my-ratings` - User's property ratings (protected)
- `/login` - User login
- `/register` - User registration

## Component Architecture

### Layout Components
- **Header** - Top navigation bar
- **Footer** - Footer with links and information
- **RootLayout** - Main layout wrapper with header and footer

### UI Components
- **Button** - Customizable button component
- **InputField** - Text input with validation
- **TextareaField** - Multi-line text input
- **SelectField** - Dropdown selection
- **LoadingSpinner** - Loading indicator
- **EmptyState** - Empty state message
- **ConfirmDialog** - Confirmation dialog
- **ReviewStars** - Star rating component
- **SectionHeader** - Section title header

### Property Components
- **PropertyCard** - Property list item
- **PropertyForm** - Property creation/editing form

## Services

### Property API
- `featured()` - Get featured properties
- `all({ search, sort })` - Get all properties with filtering
- `byId(id)` - Get property details
- `byUser(email)` - Get user's properties
- `create(property)` - Create new property
- `update(id, property)` - Update property
- `delete(id, userEmail)` - Delete property

### Review API
- `byProperty(propertyId)` - Get property reviews
- `byUser(email)` - Get user's reviews
- `create(review)` - Create new review

## Authentication

The application uses Firebase Authentication with:
- Email/Password authentication
- Google OAuth integration
- Protected routes for authenticated users
- User profile management

## Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@homenest.com or open an issue in the repository.

## Author

Mujahid Hoshen

---

Built with ❤️ using React and Vite
