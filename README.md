# WindShift

Full-scope diligence platform for decisive teams. From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.

## Features

- **Investment-grade document intelligence**: Analyze and extract insights from complex documents
- **Competitive analysis**: Track and evaluate competitors systematically
- **Expert networks**: Connect with domain experts for due diligence
- **Board-ready outputs**: Generate professional reports and presentations

## Tech Stack

- **Build Tool**: Vite with React SWC plugin for fast refresh
- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6 (client-side routing)
- **UI Library**: shadcn/ui (Radix UI primitives + Tailwind CSS)
- **Styling**: Tailwind CSS with custom animations and design tokens
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query for server state
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js (recommended installation via [nvm](https://github.com/nvm-sh/nvm))
- npm or bun package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd windshift-sail-flow

# Install dependencies
npm install
# or
bun install

# Start development server (runs on port 8080)
npm run dev
# or
bun dev
```

## Development Commands

```bash
# Start development server (runs on port 8080)
npm run dev

# Build for production
npm run build

# Build for development mode (includes dev tooling)
npm run build:dev

# Preview production build
npm preview

# Run linter
npm run lint

# Take screenshots (for testing/documentation)
npm run screenshots
```

## Project Structure

```
src/
├── components/          # Feature components
│   ├── ui/             # shadcn/ui components
│   ├── Hero.tsx        # Landing page sections
│   ├── Navigation.tsx
│   ├── Problem.tsx
│   ├── Solution.tsx
│   └── ...
├── pages/              # Route components
│   ├── Index.tsx       # Landing page
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utilities
├── assets/             # Static assets
├── App.tsx             # Root component
└── main.tsx            # Entry point
```

## Adding Components

This project uses shadcn/ui for UI components. To add new components:

```bash
npx shadcn@latest add [component-name]
```

## TypeScript Configuration

The project has relaxed TypeScript rules for rapid development. To enable stricter type checking, update the `tsconfig.json` compiler options.

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and tests
4. Submit a pull request

## License

[Add your license information here]
