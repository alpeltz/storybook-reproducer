import type { StorybookConfig } from '@storybook/vue3-vite';

import { join, dirname } from 'path';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
  build: {
    test: {
      disabledAddons: ['@storybook/addon-docs/blocks'],
    },
  },
  core: {
    enableCrashReports: false,
  },
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-docs',
    'storybook-addon-tag-badges',
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {
      // uses improved docgen: https://github.com/storybookjs/storybook/pull/22285#issuecomment-1961528118
      docgen: 'vue-component-meta',
    },
  },
  docs: {
    defaultName: 'Documentation',
  },
};
export default config;
