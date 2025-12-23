# Rum Runners St. Croix

A modern, premium waterfront dining website built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Routing**: React Router (SPA)
- **Deployment**: Vercel (static hosting)

## Features

- Fully responsive mobile-first design
- Modern premium aesthetic
- Smooth animations and transitions
- Interactive gallery with lightbox
- Tabbed menu system
- Contact integration
- SEO-friendly SPA routing

## Local Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout
│   └── sections/        # Page sections (Hero, MenuHighlights, etc.)
├── content/             # Site data and configuration
├── pages/               # Route components
├── lib/                 # Utilities (shadcn/ui setup)
└── assets/              # Static assets
```

## Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically build and deploy on pushes to main

### Environment Variables

No environment variables are required for this static site.

## Customization

### Images

Replace placeholder images in `public/images/` with actual photos:
- `hero-bg.jpg` - Main hero background
- `dish-1.jpg`, `dish-2.jpg` - Food photos
- `atmosphere-1.jpg`, `atmosphere-2.jpg` - Restaurant ambiance
- `bar.jpg` - Bar/cocktail area

### Content

Update site information in `src/content/siteData.ts`:
- Business details
- Menu items
- Hours
- Contact information

### Styling

- Colors: Modify Tailwind config or component classes
- Typography: Update font families in `index.css`
- Animations: Adjust Framer Motion settings

## Performance

- Optimized bundle size with Vite
- Lazy loading for routes
- Efficient image loading
- Minimal dependencies

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- No IE11 support

## Contributing

1. Follow the existing code style
2. Use TypeScript for type safety
3. Test on multiple screen sizes
4. Ensure animations are subtle and performant