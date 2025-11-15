# Vue.js Language Guide

AKIA.js provides comprehensive real-time support for Vue.js, with a focus on its powerful Single File Component (SFC) `.vue` format.

## How it Works: SFC Transpilation

When AKIA.js encounters a `.vue` file, it initiates a multi-stage transpilation process designed to deconstruct and reassemble the component into executable browser code.

1.  **Parsing:** The file is first parsed into its three core blocks: `<template>`, `<script>`, and `<style>`.
2.  **Script Transpilation:** The `<script>` block is processed. If it uses TypeScript (`<script lang="ts">`), types are stripped. The code is then transpiled to be browser-compatible, supporting both the **Options API** and the **Composition API**. Imports (e.g., `import { ref } from 'vue'`) are resolved via CDN through an import map.
3.  **Template Compilation:** The HTML in the `<template>` block is compiled into a JavaScript `render` function. This is a highly optimized function that Vue's runtime uses to create and update the DOM.
4.  **Style Processing:** The CSS inside the `<style>` block is extracted. If the `scoped` attribute is present, a unique data attribute is added to the template's root element, and the CSS selectors are rewritten to target only that component. This emulates Vue's scoped styling feature.
5.  **Assembly:** The transpiled script, the compiled render function, and the processed styles are assembled into a standard JavaScript object that represents the final Vue component. This object is then registered with the Vue runtime.
6.  **Blob Execution:** The assembled component script is executed via a Blob URL, making it available to your application.

## Example: A Vue SFC with Composition API

This example demonstrates a typical `.vue` file using the modern Composition API. AKIA.js handles all aspects of its real-time transpilation.

```vue
<!-- file: SimpleCounter.vue -->
<template>
  <div class="vue-counter">
    <h3>{{ title }}</h3>
    <p>Count: {{ count }}</p>
    <p>Double: {{ doubleCount }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>

<script setup>
// 'setup' attribute enables the Composition API syntax
import { ref, computed } from 'vue';

const title = 'Vue Counter';
const count = ref(0);

const doubleCount = computed(() => count.value * 2);

function increment() {
  count.value++;
}
</script>

<style scoped>
/* These styles will only apply to this component */
.vue-counter {
  padding: 1rem;
  border: 1px solid #42b983;
  border-radius: 8px;
}
button {
  background-color: #42b983;
  color: white;
}
</style>
```
