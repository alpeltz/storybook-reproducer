# Steps to reproduce error:

1. Run `yarn build` in root
2. `cd packages/lib && yarn build-storybook`
   ![error message showing default export failure](./images/error.png)
3. Run `yarn storybook` to run in dev mode:
   ![working storybook demo](./images/storybook.png)

# Investigation
Docgen plugin source code https://github.com/storybookjs/storybook/blob/e7d009f0b42536084ecd5b1ed8dcaee739aa8be3/code/frameworks/vue3-vite/src/plugins/vue-component-meta.ts 
- I think this code is incorrectly adding "export default _sfc_main;" to the file. 
