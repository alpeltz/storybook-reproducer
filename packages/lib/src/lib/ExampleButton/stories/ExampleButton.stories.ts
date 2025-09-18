import type { Meta, StoryObj } from '@storybook/vue3-vite';
import ExampleButton from '../ExampleButton.vue';
import ExampleButtonDemo from './ExampleDemo.vue';
import SimpleExample from './SimpleExample.vue';
import type { ComponentProps } from 'vue-component-type-helpers';
import simpleExampleSource from '../ExampleButton.vue?raw';

type ExampleButtonProps = ComponentProps<typeof ExampleButton> & {
  default?: string;
  count?: string;
};

const meta: Meta<ExampleButtonProps> = {
  title: 'scornful-silver-coral/ExampleButton',
  component: ExampleButton,
  args: {
    buttonOutlineStyle: 'default',
    default: '🚀 Button Text Here',
    count: 'Count',
  },
  argTypes: {
    default: {
      control: 'text',
      description: 'The text content of the button',
    },
    count: {
      control: 'text',
      description: 'The text count content of the button',
      table: {
        type: {
          summary: '#count="data"',
          detail: `data: {
  state: number,
}`,
        },
      },
    },
    // @ts-expect-error
    press: {
      description: 'Event emitted when the button is pressed',
      table: {
        type: {
          summary: '(e: MouseEvent) => void',
        },
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof meta>;
export const Demo: Story = {
  args: {
    buttonOutlineStyle: 'default',
  },
  parameters: {
    options: { showPanel: true },
    controls: {
      expanded: true,
      include: ['default', 'count', 'buttonOutlineStyle', 'onPress'],
    },
  },
  argTypes: {
    onPress: {
      action: 'pressed button',
      table: { disable: true },
    },
  },
  render: (args, { argTypes }) => ({
    components: { ExampleButtonBasic: ExampleButtonDemo },
    props: Object.keys(argTypes),
    setup() {
      return {
        buttonPress: args.onPress,
        buttonProps: args,
      };
    },
    template: `<ExampleButtonBasic v-bind="buttonProps" @press="buttonPress"></ExampleButtonBasic>`,
  }),
};

export const Simple: Story = {
  tags: ['!dev'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A simple button component that can be used in various scenarios.',
      },
      canvas: {
        sourceState: 'shown', // The scaffolder currently defaults this to 'none', which removes the code panel entirely.
      },
    },
  },
  render: (args, { argTypes }) => ({
    components: { SimpleExample },
    props: Object.keys(argTypes),
    setup() {
      return args;
    },
    template: `<SimpleExample></SimpleExample>`,
  }),
};
