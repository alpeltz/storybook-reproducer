<script setup lang="ts">
import ExampleButton from '../ExampleButton.vue';

function onPress() {
  // eslint-disable-next-line no-alert
  window.alert('Button was pressed!');
}
</script>

<template>
  <div>
    <ExampleButton aria-label="test" @press="onPress">
      <div>🚀 Simple Example</div>
      <template #count="{state}">
        <div>Count: {{ state }}</div>
      </template>
    </ExampleButton>
  </div>
</template>
