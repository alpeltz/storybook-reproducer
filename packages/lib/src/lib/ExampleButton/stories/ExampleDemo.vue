<script setup lang="ts">
import ExampleButton, {type Props as ExampleButtonProps} from '../ExampleButton.vue';

export interface Props extends ExampleButtonProps {
  default: string;
  count: string;
}

const props = withDefaults(defineProps<Props>(), {
  default: 'Basic Default Slot Text',
  count: 'Count Text Here',
  buttonOutlineStyle: 'default',
});

const emit = defineEmits(['press']);
</script>

<template>
  <div>
    <ExampleButton aria-label="test" v-bind="props" @press="emit('press', $event)">
      <div>{{ props.default }}</div>
      <template #count="{state}">
        <div>{{ props.count }}: {{ state }}</div>
      </template>
    </ExampleButton>
  </div>
</template>
