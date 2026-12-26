# YGV Landing Page

Landing page built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Motion.

## Requirements

- Node.js 20.19 or newer
- npm

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```

## UI components and animation

Add shadcn/ui components as needed:

```bash
npx shadcn@latest add card
```

Motion is available from `motion/react`:

```tsx
import { motion } from "motion/react"
```

## Deploy to Vercel

Import the Git repository into Vercel. Vercel detects Vite automatically; the
production build command is `npm run build`, and the output directory is `dist`.
