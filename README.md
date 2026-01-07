# Videoh

A UX feedback and video annotation application built with Next.js.

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun

## Quickstart

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/videoh.git
   cd videoh
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Tech Stack

- **Framework**: Next.js 16
- **UI**: React 19, Tailwind CSS 4
- **Animation**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/          # Next.js App Router pages
├── components/   # React components
├── hooks/        # Custom React hooks
├── lib/          # Utility functions
├── stores/       # Zustand state stores
└── types/        # TypeScript type definitions
```

## License

MIT
