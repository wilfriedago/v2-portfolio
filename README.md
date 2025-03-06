# Personal Portfolio Website 🚀

A modern, blazing-fast portfolio website built with Next.js 15 and TypeScript. Featuring server-side rendering, dynamic content management, and a responsive design that looks great on all devices.

![Portfolio Preview](./preview.png)

## ✨ Overview

This portfolio website is designed to showcase professional work, blog posts, and skills with:

- Server-side rendering for optimal performance
- Dynamic content management using MDX
- Responsive layouts that work seamlessly across devices
- Built-in blog platform with markdown support
- Accessibility features following WCAG 2.1 guidelines
- Dark/Light theme switching with system preference detection

## 🎯 Key Features

- **Performance Optimized**

  - Server-side rendering with Next.js 15
  - Automatic image optimization
  - Lazy loading components
  - Route prefetching

- **Content Management**

  - MDX-powered blog system
  - Custom content schemas with Velite
  - Rich text editing support
  - Automatic sitemap generation

- **Developer Experience**

  - TypeScript for type safety
  - Hot reload in development
  - Comprehensive testing setup
  - Automated CI/CD pipeline

- **Design & Accessibility**
  - Responsive design system
  - WCAG 2.1 AA compliant
  - Dark/Light mode support
  - Custom animations with Framer Motion

## 🛠 Tech Stack

### Core

- **Framework:** Next.js 15
- **Language:** TypeScript 5.6
- **Styling:** Tailwind CSS

### Testing & Quality

- [Vitest](https://vitest.dev/) for unit testing
- [Playwright](https://playwright.dev) for E2E testing
- React Testing Library
- ESLint + Prettier

### Performance & Analytics

- Vercel Analytics
- Core Web Vitals monitoring
- Lighthouse CI

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js (v22.0.0+)
- pnpm (v10.0.0+)
- Git
- PostgreSQL (v16+) - _Required for database features_

### Local Development Setup

1. **Clone the repository**

   ```sh
   git clone https://github.com/wilfriedago/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```sh
   pnpm install
   ```

3. **Environment Configuration**

   ```sh
   # Copy the example env file
   cp .env.example .env.local
   ```

   Update `.env.local` with your configuration:

   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/portfolio"
   NEXT_PUBLIC_SITE_URL="http://localhost:3000"
   # Add other required environment variables
   ```

4. **Database Setup** (if using database features)

   ```sh
   # Run database migrations
   pnpm db:migrate

   # Seed initial data (optional)
   pnpm db:seed
   ```

5. **Start Development Server**

   ```sh
   pnpm dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

### Building for Production

1. **Create production build**

   ```sh
   pnpm build
   ```

2. **Start production server**

   ```sh
   pnpm start
   ```

## 📁 Project Structure

> [!NOTE]
> The project structure follows a modular architecture inspired by the [Bulletproof React Project Structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md), with a little customization and personal preference.

Here's an overview of the project structure:

```sh
portfolio/
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js app directory
│   ├── components/         # Reusable components
│   ├── configs/            # Configuration files
│   ├── contents/           # MDX content files
│   ├── features/           # Feature modules
│   ├── hooks/              # Custom hooks
│   ├── libs/               # Utility functions
│   ├── providers/          # Context providers
│   ├── stores/             # Global state management
│   ├── styles/             # Global styles
│   ├── types/              # TypeScript types
│   ├── utils/              # Utility functions
│   └── middleware.ts       # Middleware functions
├── tests/                  # Test files
├── .env.example            # Example environment file
├── .gitignore              # Git ignore file
├── cspell.json             # CSpell configuration
├── eslint.config.mjs       # ESLint configuration
├── next.config.mjs         # Next.js configuration
├── package.json            # NPM package file
├── postcss.config.mjs      # PostCSS configuration
├── README.md               # Readme file
├── stylelint.config.mjs    # Stylelint configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── velite.config.ts        # Velite configuration
├── vercel.json             # Vercel configuration
└── vitest.config.ts        # Vitest configuration
```

## 🧪 Testing

```sh
# Run unit tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Run all tests with coverage
pnpm test:coverage
```

## 📈 Performance

- Lighthouse Score: 100/100
- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- Cumulative Layout Shift: < 0.1

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/123-amazing-feature`)
3. Commit your changes (`git commit -m 'feat(pages): add some amazing feature'`)
4. Push to the branch (`git push origin feat/123-amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the GPL-3.0 license - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by [Wilfried AGO](https://github.com/wilfriedago)
