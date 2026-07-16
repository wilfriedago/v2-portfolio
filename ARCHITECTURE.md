# Portfolio Project Architecture

## 📁 Project Structure

> [!NOTE]
> The project structure follows a modular architecture inspired by the [Bulletproof React Project Structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md), with a little customization and personal preference.

Here's an overview of the project structure:

```sh
portfolio/
├── .github/                # GitHub Actions workflows
├── .husky/                 # Husky hooks
├── .vscode/                # VSCode settings
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js app directory
│   ├── components/         # Reusable components
│   ├── configs/            # Configuration files
│   ├── constants/          # Constants and enums
│   ├── contents/           # MDX content files
│   ├── hooks/              # Custom hooks
│   ├── libs/               # Utility functions
│   ├── locales/            # Localization files
│   ├── modules/            # Feature modules
│   ├── providers/          # Context providers
│   ├── stores/             # State management stores
│   ├── styles/             # Global styles
│   ├── types/              # TypeScript types
│   ├── utils/              # Utility functions
│   └── middleware.ts       # Middleware functions
├── tests/                  # Test files
├── .coderabbit.yaml        # Coderabbit configuration
├── .commitlintrc           # Commitlint configuration
├── .editorconfig           # Editor configuration
├── .env.example            # Example environment file
├── .gitignore              # Git ignore file
├── .gitattributes          # Git attributes file
├── .mailmap                # Mailmap file for Git
├── .lintstagedrc           # Lint-staged configuration
├── eslint.config.mjs       # ESLint configuration
├── global.d.ts             # Global TypeScript declarations
├── lib.es5.d.ts            # TypeScript library definitions
├── next-env.d.ts           # Next.js environment definitions
├── reset.d.ts              # TypeScript reset file
├── next.config.mjs         # Next.js configuration
├── package.json            # NPM package file
├── .npmrc                  # NPM configuration
├── .nvmrc                  # NVM configuration
├── pnpm-lock.yaml          # pnpm lock file
├── pnpm-workspace.yaml     # pnpm workspace file
├── playwright.config.ts    # Playwright configuration
├── postcss.config.mjs      # PostCSS configuration
├── README.md               # Readme file
├── ARCHITECTURE.md         # Architecture documentation
├── AUTHORS                 # Authors file
├── CHANGELOG.md            # Changelog file
├── CODE_OF_CONDUCT.md      # Code of conduct file
├── CONTRIBUTING.md         # Contributing guidelines
├── LICENSE                 # License file
├── preview.png             # Preview image
├── SECURITY.md             # Security policy
├── TODO.md                 # List of tasks and features
├── tsconfig.json           # TypeScript configuration
├── velite.config.ts        # Velite configuration
├── vercel.json             # Vercel configuration
├── .vercelignore           # Vercel ignore file
└── vitest.config.ts        # Vitest configuration
```

## 🏛️ Architectural Decisions

### Component Structure (Atomic Design)

The project follows the [Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/) methodology for structuring UI components:

- **Atoms** (`src/components/atoms/`): Fundamental building blocks like buttons, inputs, and links that cannot be broken down further.
- **Molecules** (`src/components/molecules/`): Simple combinations of atoms that form relatively simple UI components with specific functionality (e.g., form fields, menu items, cards).
- **Organisms** (`src/components/organisms/`): Complex UI components composed of molecules and atoms that form distinct sections of the interface (e.g., headers, footers, forms).

This approach enhances reusability and maintainability by establishing a clear hierarchy of components.

### Next.js App Router

The project uses Next.js App Router (`src/app/`) with nested layouts, which offers:

- More intuitive page organization with nested routes
- Layouts that persist between page navigations
- Server Components by default for improved performance
- Streaming and partial rendering

Structure:

- `(pages)/` - Contains main website pages
- `(routes)/` - Contains API routes and other non-page routes
- `layout.tsx` - Root layout that wraps all pages
- `providers.tsx` - Client-side providers for themes, state, etc.

### Feature-Based Modules

The `src/modules/` directory contains feature-based modules, where each module represents a distinct feature or domain of the application:

- Each module encapsulates all related components, hooks, and utilities
- Promotes separation of concerns and code organization by feature
- Makes the codebase more maintainable and scalable

### Content Management with Velite

The project uses [Velite](https://velite.js.org) (`velite.config.ts`) for content management:

- Transforms markdown/MDX files into type-safe data
- Provides a structured way to manage blog posts, projects, and other content
- Integrates with Next.js for static and dynamic content generation

### Internationalization (i18n)

The project supports multiple languages using `next-intl`:

- Locale files stored in `src/locales/`
- Translation keys organized by feature or page
- URL patterns for language switching

### Design System and Styling

The project uses Tailwind CSS with additional tools:

- `tailwind-variants` for component styling with variants
- Custom utility functions for merging class names
- Consistent theming with dark/light mode support

### Testing Strategy

Testing is structured in the `tests/` directory:

- Component tests for individual UI components
- E2E tests with Playwright for full user flows
- Unit tests for utility functions and hooks

## 🔄 Data Flow

1. **Static Content**: MDX files in `src/contents/` are processed by Velite during build time
2. **Dynamic Data**: API calls via SWR for client-side data fetching
3. **State Management**: Combination of React Context and hooks for state management
4. **Rendering**: Server Components for static content, Client Components for interactive elements

## 🧩 Dependencies Overview

- **UI Framework**: Next.js
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR
- **Content**: Velite for MDX processing
- **Animation**: Motion library
- **Internationalization**: next-intl
- **Icons**: Lucide React

Refer to the `docs/` directory for detailed guides on common development tasks in this project.
