<script setup lang="ts">
import { ref, type VNode } from 'vue';

type State = number;
const state = ref(0 as State);

export interface Props {
  /** The outline style of the button. This affects the border visuals of the button. */
  buttonOutlineStyle?: 'default' | 'dotted' | 'dash';
}

const { buttonOutlineStyle = 'default' } = defineProps<Props>();

defineSlots<{
  default: () => VNode[];
  count: (props: { state: State }) => VNode[];
}>();

const emits = defineEmits(['press']);
const onClick = (evt: unknown) => {
  emits('press', evt);
  state.value++;
};
</script>

<template>
  <div
    :class="{
      [$style.default]: true,
      [$style[buttonOutlineStyle]]: true,
    }"
  >
    <button aria-label="example button" :class="[$style.btn]" @click="onClick">
      <slot>exported content</slot>
      <slot name="count" :state="state"></slot>
    </button>
    <br />
  </div>
</template>

<style module lang="scss">
.default {
  --border-style: solid;
}
.dotted {
  --border-style: dotted;
}
.dash {
  --border-style: dashed;
}
.btn {
  background-color: #00aeef;
  color: #ffffff;
  font-size: 1.4rem;
  border: 1px solid;
  border-color: #037fac;
  border-width: 8px;
  border-style: var(--border-style);
  border-radius: 14px;
  padding: 1rem;
}
</style>
