// Luật ESLint ép các quy tắc ở CLAUDE.md Mục 3.2–3.5.
// Giới hạn khai báo một lần ở đây; đổi giới hạn thì sửa tại LIMITS.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

const LIMITS = {
  maxLinesPerFunction: 20,
  maxDepth: 2,
  maxParams: 3,
  complexity: 8,
  maxLines: 200,
  maxNestedCallbacks: 1,
};

const ALLOWED_NUMBERS = [0, 1, -1];

const IGNORED_PATHS = [
  '**/node_modules/**',
  '**/dist/**',
  '**/.next/**',
  '**/.expo/**',
  '**/coverage/**',
  '**/.turbo/**',
  'can-nguoi-binh-dai/**',
];

// Nơi được phép khai báo giá trị cố định (nơi tập trung) và nơi chạy test.
const DECLARATION_FILES = [
  '**/constants/**',
  '**/messages/**',
  '**/theme/**',
  '**/*.config.*',
  '**/prisma/seed/**',
  '**/prisma/seed.ts',
];
const TEST_FILES = ['**/*.spec.ts', '**/*.spec.tsx', '**/*.test.ts', '**/*.test.tsx', '**/test/**'];

const NESTED_FUNCTION_MESSAGE =
  'Không định nghĩa hàm bên trong hàm. Tách ra thành hàm riêng có tên (CLAUDE.md 3.4).';

const maintainabilityRules = {
  'max-lines-per-function': [
    'error',
    { max: LIMITS.maxLinesPerFunction, skipBlankLines: true, skipComments: true },
  ],
  'max-depth': ['error', LIMITS.maxDepth],
  'max-params': ['error', LIMITS.maxParams],
  complexity: ['error', LIMITS.complexity],
  'max-lines': ['error', { max: LIMITS.maxLines, skipBlankLines: true, skipComments: true }],
  'max-nested-callbacks': ['error', LIMITS.maxNestedCallbacks],
  'no-nested-ternary': 'error',
  'no-console': 'error',
  'no-magic-numbers': [
    'error',
    { ignore: ALLOWED_NUMBERS, ignoreArrayIndexes: true, enforceConst: true },
  ],
  'no-restricted-syntax': [
    'error',
    { selector: 'FunctionDeclaration FunctionDeclaration', message: NESTED_FUNCTION_MESSAGE },
    {
      selector:
        ':function VariableDeclarator > :matches(ArrowFunctionExpression, FunctionExpression)',
      message: NESTED_FUNCTION_MESSAGE,
    },
    {
      selector:
        'CallExpression[callee.property.name="then"] CallExpression[callee.property.name="then"]',
      message: 'Không lồng .then(). Dùng async/await.',
    },
  ],
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/ban-ts-comment': 'error',
};

const apiLayerRule = {
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        {
          group: ['@prisma/client', '@aws-sdk/*', 'expo-server-sdk'],
          message:
            'Controller/service không import SDK ngoài trực tiếp. Dùng interface và tiêm vào (CLAUDE.md 3.2).',
        },
      ],
    },
  ],
};

const noDeepFeatureImportRule = {
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        {
          group: ['@/features/*/*'],
          message: 'Import feature khác qua file index của nó, không import sâu vào bên trong.',
        },
      ],
    },
  ],
};

export default tseslint.config(
  { ignores: IGNORED_PATHS },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node, ...globals.es2022 } },
    rules: maintainabilityRules,
  },
  {
    files: ['apps/mobile/**/*.{ts,tsx}', 'apps/web/**/*.{ts,tsx}'],
    plugins: { react, 'react-hooks': reactHooks },
    languageOptions: { globals: { ...globals.browser } },
    settings: { react: { version: 'detect' } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react/jsx-no-literals': [
        'error',
        { noStrings: true, ignoreProps: true, allowedStrings: [] },
      ],
    },
  },
  {
    files: ['apps/api/src/**/*.controller.ts', 'apps/api/src/**/*.service.ts'],
    rules: apiLayerRule,
  },
  {
    files: ['apps/mobile/src/**/*.{ts,tsx}'],
    rules: noDeepFeatureImportRule,
  },
  {
    files: ['**/*.config.{js,cjs}'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    files: DECLARATION_FILES,
    rules: { 'no-magic-numbers': 'off', 'max-lines': 'off' },
  },
  {
    files: TEST_FILES,
    rules: {
      'no-magic-numbers': 'off',
      'max-lines-per-function': 'off',
      'max-nested-callbacks': 'off',
      'react/jsx-no-literals': 'off',
    },
  },
);
