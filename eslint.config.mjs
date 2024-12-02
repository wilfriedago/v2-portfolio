// @ts-check

import antfu from '@antfu/eslint-config'
// @ts-expect-error missing types
import next from '@next/eslint-plugin-next'
// @ts-expect-error missing types
import checkFile from 'eslint-plugin-check-file'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import noSecrets from 'eslint-plugin-no-secrets'
import perfectionist from 'eslint-plugin-perfectionist'
import security from 'eslint-plugin-security'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import sonarjs from 'eslint-plugin-sonarjs'
import tailwindcss from 'eslint-plugin-tailwindcss'
import unicorn from 'eslint-plugin-unicorn'
import vitest from 'eslint-plugin-vitest'

const eslintConfig = antfu(
  {
    react: true,
    lessOpinionated: true,
    formatters: {
      css: true,
      markdown: true,
      prettierOptions: {
        printWidth: 140
      }
    },
    typescript: {
      overrides: {
        'ts/consistent-type-definitions': ['error', 'interface']
      }
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module'
    },
    settings: {
      tailwindcss: {
        callees: ['classnames', 'cx', 'clsx', 'tw', 'css'],
        classRegex: '^class(Name)?$|^tw?$' // can be modified to support custom attributes. E.g. "^tw$" for `twin.macro`
      },
      react: {
        version: 'detect'
      }
    }
  },
  ...tailwindcss.configs['flat/recommended'],
  {
    plugins: { security },
    rules: {
      ...security.configs.recommended.rules
    }
  },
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
            [String.raw`^\u0000`], // Side effect imports.
            ['^node:'], // Node.js builtins.
            ['^react', '^react-dom', '^next'], // Packages. `react`, `react-dom`, `next` are grouped together
            [String.raw`^@?\w`, '^next-'], // External packages.
            [String.raw`^contents`], // Custom imports.
            [String.raw`^@/`], // Internal packages.
            [String.raw`^\.\.(?!/?$)`, String.raw`^\.\./?$`], // Parent imports. Put `..` last.
            [String.raw`^\.`] // Other relative imports. Put same-folder imports and `.` last.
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
      'sonarjs/todo-tag': 'warn',
      'sonarjs/no-nested-conditional': 'off', // Avoid conflicts with `unicorn/no-nested-ternary`
      'sonarjs/fixme-tag': 'warn'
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
      'check-file/filename-naming-convention': ['error', { '**': 'KEBAB_CASE' }, { ignoreMiddleExtensions: true }],
      'check-file/folder-naming-convention': ['error', { '**/!((pages)|(routes))': 'KEBAB_CASE' }]
    }
  },
  {
    files: ['src/**/*.text.ts(x)'],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-unnecessary-text': 'error',
      'vitest/max-nested-describe': ['error', { max: 3 }]
    },
    settings: {
      vitest: {
        typecheck: true
      }
    },
    languageOptions: {
      globals: {
        ...vitest.environments.env.globals
      }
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
      'react-hooks/rules-of-hooks': 'off', // Avoid conflicts with `react-hooks/exhaustive-deps`
      'sonarjs/no-array-index-key': 'off', // Avoid conflicts with `react/no-array-index-key`
      'sonarjs/no-dead-store': 'off', // Avoid conflicts with `@typescript-eslint/no-unused-vars`
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
      'style/arrow-parens': ['error', 'always'], // Use arrow function parens only when needed
      'style/brace-style': ['error', '1tbs'], // Use the default brace style
      'style/comma-dangle': ['error', 'never'], // Avoid trailing commas
      'ts/consistent-type-definitions': ['error', 'type'], // Use `type` instead of `interface`
      'tailwindcss/classnames-order': 'off', // conflicts with prettier-plugin-tailwindcss
      'tailwindcss/enforces-negative-arbitrary-values': 'error',
      'tailwindcss/enforces-shorthand': 'error',
      'tailwindcss/migration-from-tailwind-2': 'error',
      'tailwindcss/no-custom-classname': ['error', {
        cssFiles: ['**/*.css', '**/*.scss', '!**/node_modules', '!**/.*', '!**/dist', '!**/build']
      }]
    }
  }
)

export default eslintConfig
