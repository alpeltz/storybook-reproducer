import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';
import { renderLabel } from 'storybook-addon-tag-badges';

addons.setConfig({
  theme: create({
    base: 'dark',
    brandTitle: 'Reproducing default export',
  }),
  sidebar: {
    filters: {
      a: (item) => (item.tags ? !item.tags.includes('hidden') : true),
    },
    renderLabel,
  },
});
