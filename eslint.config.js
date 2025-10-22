import js from '@eslint/js'
import tseslint from '@typescript-eslint/eslint-plugin'
import tsparser from '@typescript-eslint/parser'

export default [
  js.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        project: './tsconfig.json',
      },
      globals: {
        // Figma plugin globals
        figma: 'readonly',
        // Figma types
        SceneNode: 'readonly',
        BaseNode: 'readonly',
        FrameNode: 'readonly',
        TextNode: 'readonly',
        RectangleNode: 'readonly',
        EllipseNode: 'readonly',
        LineNode: 'readonly',
        VectorNode: 'readonly',
        InstanceNode: 'readonly',
        ComponentNode: 'readonly',
        BooleanOperationNode: 'readonly',
        StarNode: 'readonly',
        PolygonNode: 'readonly',
        GroupNode: 'readonly',
        FontName: 'readonly',
        // Penpot plugin globals  
        penpot: 'readonly',
        // Browser globals (for UI context)
        window: 'readonly',
        document: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        // Node.js globals (for tests)
        process: 'readonly',
        require: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['error', { 
        'argsIgnorePattern': '^_',
        'varsIgnorePattern': '^_'
      }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-this-alias': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/ban-ts-comment': ['warn', { 
        'ts-expect-error': 'allow-with-description',
        'minimumDescriptionLength': 3
      }],
      'no-case-declarations': 'off',
    },
  },
  {
    // Relaxed rules for test files
    files: ['tests/**/*.ts', 'tests/**/*.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { 
        'argsIgnorePattern': '^_',
        'varsIgnorePattern': '^_'
      }],
    },
  },
  {
    // Even more relaxed rules for mock files
    files: ['tests/mocks/**/*.ts', 'tests/mocks/**/*.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-unsafe-function-type': 'off',
    },
  },
  {
    ignores: ['dist/**', 'node_modules/**', '*.js'],
  },
]
