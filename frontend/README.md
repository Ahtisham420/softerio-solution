# Softerio Solutions - Frontend

Next.js frontend application for Softerio Solutions website.

## Tech Stack

- **Framework:** Next.js 13
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI + shadcn/ui
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend server running (see ../backend)

### Installation

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
# Copy env.example.txt to .env.local
copy env.example.txt .env.local
```

4. Update `.env.local` with your values

5. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Project Structure

```
frontend/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── about/           # About page
│   ├── contact/         # Contact page
│   ├── services/        # Services page
│   ├── portfolio/       # Portfolio page
│   └── ...
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ...
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
│   ├── utils.ts       # CN utility
│   └── api.ts         # Backend API client
├── public/             # Static assets
│   ├── icons/
│   └── images/
└── package.json
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:5000` |
| `NEXT_PUBLIC_SITE_URL` | Frontend URL | `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_NAME` | Site name | `Softerio Solutions` |
| `NEXT_PUBLIC_ENABLE_CHAT` | Enable chat widget | `true` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | - |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Backend Integration

The frontend connects to the backend API for:
- Contact form submissions
- Dynamic content (future)

Make sure the backend server is running before starting the frontend.

### API Calls

See `lib/api.ts` for available API functions:
- `submitContactForm(data)` - Submit contact form
- `getContacts(page, limit, status)` - Get contacts (admin)
- `getContactStats()` - Get contact statistics
- `checkHealth()` - Check backend health

## Pages

| Path | Description |
|------|-------------|
| `/` | Home page |
| `/about` | About us |
| `/services` | Our services |
| `/portfolio` | Portfolio showcase |
| `/contact` | Contact form |
| `/blog` | Blog posts |
| `/team` | Team members |
| `/testimonials` | Client testimonials |

## Styling

- Tailwind CSS with custom configuration
- Dark mode support via `next-themes`
- CSS variables for theming
- shadcn/ui components

