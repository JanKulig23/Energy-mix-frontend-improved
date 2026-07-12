# UK Energy Mix & EV Charging Optimizer — Frontend

React (Next.js) frontend for visualizing the UK energy generation mix and finding optimal EV charging windows.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Charts**: Recharts
- **Styling**: CSS Modules + CSS Custom Properties
- **Testing**: Jest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 20+
- npm 9+
- Backend API running (see backend README)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

For production (Render), set this to your deployed backend URL.

### Running Locally

```bash
npm run dev
```

The app starts at `http://localhost:3000`.

## Features

### Energy Generation Mix
- Three interactive pie charts (today, tomorrow, day after tomorrow)
- Daily average percentages for each energy source
- Clean energy percentage badge on each chart
- Theme-aware colours

### EV Charging Optimizer
- Slider to select charging duration (1–6 hours)
- Calculates optimal window with highest clean energy share
- Displays start/end times and average clean energy percentage

### Accessibility
- Skip-to-content link
- ARIA labels on all interactive elements
- Keyboard-navigable interface
- High-contrast theme mode for visually impaired users
- Semantic HTML throughout

### Theming
- Light mode (default, follows system preference)
- Dark mode
- High-contrast mode
- Persisted in localStorage

## Testing

```bash
npm test              # Run all tests
npm run test:coverage # Run with coverage
```

## Building for Production

```bash
npm run build
npm start
```

## Architecture

```
src/
├── app/               # Next.js App Router pages and layout
├── components/        # Reusable UI components (CSS Modules)
├── context/           # React Context providers (theme)
├── hooks/             # Custom React hooks
├── services/          # API client
├── types/             # TypeScript interfaces
└── utils/             # Helpers (colors, formatting)
```

## License

MIT
