# CUI Inspection PWA

A production-ready Progressive Web App for managing Corrosion Under Insulation (CUI) inspections with offline capabilities, role-based workflows, and comprehensive analytics.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **UI Library**: Ant Design 5
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore + Auth + Storage)
- **Charts**: Recharts
- **PWA**: Service Worker with offline support 


## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase project with Firestore, Authentication, and Storage enabled
- Google Cloud Storage bucket (optional, for photo storage)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Firebase credentials to `.env.local`

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/             # React components
├── config/                 # Configuration files (Firebase, etc.)
├── contexts/               # React contexts (Auth, etc.)
├── services/               # Business logic services
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
└── public/                 # Static assets
```

## Features

- ✅ **Offline-First**: Works without internet connection
- ✅ **Role-Based Access**: Admin, Client, Inspector, NDE Tech roles
- ✅ **State Machine**: Strict circuit status transitions
- ✅ **Photo Management**: Compressed uploads with required captions
- ✅ **Dashboard Analytics**: Real-time KPIs and charts
- ✅ **Mobile Optimized**: Responsive design for field tablets

## Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Authentication (Email/Password)
4. Enable Storage
5. Copy your Firebase config to `.env.local`

## Deployment

Deploy to Firebase Hosting or Vercel:

```bash
# Build
npm run build

# Deploy to Firebase
firebase deploy

# Or deploy to Vercel
vercel deploy
```

## License

Private - All Rights Reserved
