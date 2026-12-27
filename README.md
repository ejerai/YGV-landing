# React + TypeScript + Vite

This project uses the React plugin for Vite to provide Fast Refresh during
development. It is built with TypeScript and configured with ESLint.

## Getting Started

Requirements: Node.js 20.19 or newer and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
```

## Deployment

This Vite app can be deployed to Vercel by importing its Git repository.
Vercel detects Vite automatically. The build command is `npm run build`, and
the output directory is `dist`.
