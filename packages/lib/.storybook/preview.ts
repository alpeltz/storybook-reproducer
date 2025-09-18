import type { Preview } from '@storybook/vue3-vite';

import DocumentationTemplate from './DocumentationTemplate.mdx';
const preview: Preview = {
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
