# Recharts Showcase

A single-page React application that demonstrates the full power of the [Recharts](https://recharts.org) charting library. Built with React, TypeScript, Vite, and Tailwind CSS.

![Recharts Showcase](screenshots/preview.png)
<!-- Add screenshot to screenshots/ directory -->

## Features

### Chart Types (10+)

| Chart | Description |
|-------|-------------|
| **Line Chart** | Multi-series with tooltips showing monthly revenue trends |
| **Area Chart** | Stacked with gradient fills for website traffic data |
| **Bar Chart** | Grouped + stacked variants comparing product revenue |
| **Pie Chart** | Custom labels, legend, and per-slice coloring |
| **Radar Chart** | Multi-dimensional performance comparison |
| **Scatter Plot** | Bubble sizing via ZAxis with multiple groups |
| **Composed Chart** | Bar + Line + Area in one view (dual Y-axes) |
| **Treemap** | Hierarchical budget allocation with custom content |
| **Radial Bar Chart** | Task completion percentages with custom legend |
| **Funnel Chart** | Conversion funnel from visits to repeat purchases |

### UI & UX

- 🎨 **Dark mode** — toggle or auto-detect system preference
- 📱 **Responsive layout** — 2-column grid on desktop, single column on mobile
- ✨ **Smooth animations** — all charts animate on render (1500ms duration)
- 💬 **Interactive tooltips** — hover over any data point for details
- 📊 **Legends** — all charts include interactive legends
- 🎯 **Shared color palette** — consistent colors across all charts
- 🖱️ **Hover effects** — subtle scale + shadow on chart cards
- 🔄 **Smooth scrolling** — native smooth scroll behavior
- 🌈 **Hero header** — gradient background with decorative elements

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd recharts-showcase

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build

```bash
npm run build
```

The production build will be output to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Run Tests

```bash
npm test
```

### Type Check

```bash
npx tsc -b
```

## Tech Stack

- **React** 19 + **TypeScript** 5.9
- **Vite** 8 — fast build tooling
- **Recharts** 3.x — composable charting library
- **Tailwind CSS** v4 — utility-first styling (class-based dark mode)
- **Vitest** + **Testing Library** — unit testing

## Project Structure

```
src/
├── components/
│   ├── charts/          # Chart section components
│   ├── ChartCard.tsx    # Reusable card wrapper
│   ├── DarkModeToggle.tsx
│   └── HeroHeader.tsx
├── data/                # Sample data modules
├── hooks/               # Custom React hooks
│   └── useDarkMode.ts
├── utils/               # Shared utilities
│   └── colors.ts        # Shared color palette
└── test/                # Test setup
```

## License

MIT
