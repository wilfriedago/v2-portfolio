import antfu from '@antfu/eslint-config'
// @ts-expect-error missing types
import next from '@next/eslint-plugin-next'
// @ts-expect-error missing types
import checkFile from 'eslint-plugin-check-file'
import jsxA11y from 'eslint-plugin-jsx-a11y'
// @ts-expect-error missing types
import noSecrets from 'eslint-plugin-no-secrets'
import perfectionist from 'eslint-plugin-perfectionist'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import sonarjs from 'eslint-plugin-sonarjs'
import tailwind from 'eslint-plugin-tailwindcss'
import unicorn from 'eslint-plugin-unicorn'

export default antfu(
  {
    react: true,
    lessOpinionated: true,

    formatters: {
      css: true,
      html: true,
      markdown: true,
      prettierOptions: {
        printWidth: 140
      }
    },

    ignores: ['next-env.d.ts'],

    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module'
    },

    settings: {
      tailwindcss: {
        classRegex: '^className$|^tw$',
        removeDuplicates: true
      },
      react: {
        version: 'detect'
      }
    }
  },
  ...tailwind.configs['flat/recommended'],
  {
    plugins: { 'jsx-a11y': jsxA11y },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      'jsx-a11y/anchor-is-valid': 'off' // Allow using `href` without `href` attribute
    }
  },
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // Side effect imports.
            [String.raw`^\u0000`],
            // Node.js builtins.
            ['^node:'],
            // Packages. `react`, `react-dom`, `next` are grouped together
            ['^react', '^react-dom', '^next'],
            // External packages.
            [String.raw`^@?\w`, '^next-'],
            // Internal packages.
            [String.raw`^@/`],
            // Custom imports.
            [String.raw`^contents`],
            // Parent imports. Put `..` last.
            [String.raw`^\.\.(?!/?$)`, String.raw`^\.\./?$`],
            // Other relative imports. Put same-folder imports and `.` last.
            [String.raw`^\.`]
          ]
        }
      ]
    }
  },
  {
    plugins: { sonarjs },
    rules: {
      ...sonarjs.configs.recommended.rules,
      'sonarjs/no-unknown-property': [
        'error',
        { ignore: ['tw'] } // Allow using `tw` property
      ],
      'sonarjs/sonar-no-unused-vars': 'off', // Avoid conflicts with `@typescript-eslint/no-unused-vars`
      'sonarjs/todo-tag': 'warn'
    }
  },
  {
    plugins: { '@next/next': next },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs['core-web-vitals'].rules,
      '@next/next/no-duplicate-head': 'off', // Allow duplicate head tags
      '@next/next/no-html-link-for-pages': 'off', // Allow using `Link` with `href` attribute
      '@next/next/no-img-element': 'off', // Allow using `img` element
      '@next/next/no-page-custom-font': 'off', // Allow using custom fonts
      '@next/next/no-sync-scripts': 'off' // Allow using synchronous scripts
    }
  },
  {
    files: ['src/**/*.ts(x)'],
    plugins: { 'no-secrets': noSecrets },
    rules: {
      'no-secrets/no-secrets': 'warn'
    }
  },
  {
    plugins: { unicorn },
    rules: {
      ...unicorn.configs.recommended.rules,
      'unicorn/filename-case': 'off', // Allow using any filename case
      'unicorn/no-null': 'off', // Allow using `null`
      'unicorn/prevent-abbreviations': 'off' // Allow using abbreviations
    }
  },
  {
    files: ['src/**/*.ts(x)'],
    plugins: { perfectionist },
    rules: {
      'perfectionist/sort-objects': 'error' // Sort object properties
    }
  },
  {
    files: ['src/**/*'],
    plugins: { 'check-file': checkFile },
    rules: {
      'check-file/filename-naming-convention': ['error', { '**/*.{ts,tsx}': 'KEBAB_CASE' }, { ignoreMiddleExtensions: true }]
    }
  },
  {
    rules: {
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/features/articles',
              from: './src/features',
              except: ['./articles'],
              message: 'Articles should not import from other features'
            },
            {
              target: './src/features/categories',
              from: './src/features',
              except: ['./categories'],
              message: 'Categories should not import from other features'
            },
            {
              target: './src/features/tags',
              from: './src/features',
              except: ['./tags/*'],
              message: 'Tags should not import from other features'
            },

            // enforce unidirectional codebase:
            // e.g. src/app can import from src/features but not the other way around
            {
              target: './src/features',
              from: './src/app'
            },

            // e.g src/features and src/app can import from these shared modules but not the other way around
            {
              target: [
                './src/components',
                './src/hooks',
                './src/lib',
                './src/types',
                './src/utils'
              ],
              from: ['./src/features', './src/app']
            }
          ]
        }
      ],
      'perfectionist/sort-named-imports': 'off', // Avoid conflicts with `simple-import-sort` plugin
      'perfectionist/sort-imports': 'off', // Avoid conflicts with `simple-import-sort` plugin
      'dot-notation': 'off', // Allow using bracket notation
      'node/prefer-global/process': 'off', // Allow using `process.env` instead of `global.process.env`
      'react/prefer-destructuring-assignment': 'off', // Vscode doesn't support automatically destructuring
      'sort-imports': 'off', // Avoid conflicts with `simple-import-sort` plugin
      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
      'style/arrow-parens': ['error', 'always'], // Use arrow function parens only when needed
      'style/brace-style': ['error', '1tbs'], // Use the default brace style
      'style/comma-dangle': ['error', 'never'], // Avoid trailing commas
      'tailwindcss/no-contradicting-classname': 'error',
      'tailwindcss/no-custom-classname': [
        'error',
        {
          whitelist: ['dot', 'dots-container', 'mdx']
        }
      ],
      'tailwindcss/no-unnecessary-arbitrary-value': 'error',
      'ts/consistent-type-definitions': ['error', 'type'] // Use `type` instead of `interface`
    }
  }
)
