# CLAUDE.md

This file provides guidance to Claude Code (claude.io/code) when working with code in this repository.

## Development Commands

### Core Development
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
```

### Alternative Package Manager
This project uses `bun.lockb`, indicating Bun compatibility. Commands can be run with either npm or bun.

## Project Architecture

### Tech Stack
- **Build Tool**: Vite with React SWC plugin for fast refresh
- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6 (client-side routing)
- **UI Library**: shadcn/ui (Radix UI primitives + Tailwind CSS)
- **Styling**: Tailwind CSS with custom animations and design tokens
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query for server state
- **Animations**: Framer Motion

### Directory Structure

```
src/
├── components/          # Feature components
│   ├── ui/             # shadcn/ui components (auto-generated, prefer editing via shadcn CLI)
│   ├── Hero.tsx        # Landing page sections
│   ├── Navigation.tsx
│   ├── Problem.tsx
│   ├── Solution.tsx
│   ├── DayOneValue.tsx
│   ├── WhatYouGet.tsx
│   ├── ProofAndCTA.tsx
│   ├── Footer.tsx
│   ├── ParticleSystem.tsx
│   ├── SailShape.tsx
│   └── MagneticButton.tsx
├── pages/              # Route components
│   ├── Index.tsx       # Landing page composition
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
│   ├── use-mobile.tsx  # Responsive breakpoint detection
│   └── use-toast.ts    # Toast notification management
├── lib/                # Utilities
│   └── utils.ts        # cn() helper for className merging
├── assets/             # Static assets
├── App.tsx             # Root component with providers
├── main.tsx            # Entry point
└── index.css           # Global styles with CSS variables
```

### Key Architectural Patterns

**Path Aliases**: Use `@/` prefix for all imports (configured in tsconfig.json and vite.config.ts)
```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

**Component Organization**:
- Landing page follows section-based composition pattern in `Index.tsx`
- Each major section is a separate component in `/components`
- UI primitives are in `/components/ui` (managed by shadcn)

**Routing Setup**:
- All custom routes must be added **above** the catch-all `"*"` route in `App.tsx`
- React Router is wrapped with QueryClientProvider and TooltipProvider

**Styling System**:
- Uses CSS variables for theming (defined in `index.css`)
- Custom design tokens in `tailwind.config.ts`:
  - Font families: Figtree (heading), Space Grotesk (body)
  - Custom animations: float, pulse-glow, shimmer
  - Dark mode support via class strategy

**shadcn/ui Components**:
- Configuration in `components.json`
- Add new components via: `npx shadcn@latest add [component-name]`
- Do not manually edit components in `/components/ui` - regenerate instead

### TypeScript Configuration

The project has relaxed TypeScript rules for rapid development:
- `noImplicitAny: false`
- `strictNullChecks: false`
- `noUnusedLocals: false`
- `noUnusedParameters: false`

When adding stricter type checking, update `tsconfig.json` compiler options.

### Development Server

Vite dev server is configured to:
- Listen on all interfaces (`host: "::"`)
- Run on port 8080
- Use `lovable-tagger` plugin in development mode for component tracking

### Lovable Integration

This project was created with Lovable (https://lovable.dev). Changes can be made via:
1. Lovable web interface (auto-commits to repo)
2. Local development (push changes to sync with Lovable)
3. GitHub Codespaces or direct GitHub editing

## Important Notes

- Always add new routes in `App.tsx` **before** the `"*"` NotFound route
- Use the `cn()` utility from `@/lib/utils` for conditional className merging
- ESLint has `@typescript-eslint/no-unused-vars` disabled - clean up manually
- The project uses SWC for faster builds instead of Babel
