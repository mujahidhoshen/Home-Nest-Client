# HomeNest Client

HomeNest is a responsive real estate listing frontend built with React, Vite, Firebase Authentication, Tailwind CSS, and DaisyUI.

## Live Site

https://home-nest-client-gamma.vercel.app

## Features

- Public homepage with carousel banner, featured listings, and real estate content sections.
- All Properties page with property-name search and backend-powered sorting.
- Firebase login, registration, Google sign-in, and protected route persistence.
- Authenticated add, update, delete, property details, and ratings pages.
- Toast feedback, loading states, custom 404 page, and responsive card layouts.

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_URL` and the Firebase web app variables in `.env`.

## Build

```bash
npm run build
```

The production output is generated in `dist/`.
