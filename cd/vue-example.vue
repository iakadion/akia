<!--
This is an example of a Vue Single File Component (SFC).
AKIA.js can transpile this .vue file in real-time, handling the
<template>, <script>, and <style> blocks automatically.
-->

<template>
  <div class="vue-container">
    <h1>Hello from Vue and AKIA.js!</h1>
    <p>The current count is: {{ count }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>

<script>
// AKIA.js will handle resolving this from a CDN or import-map.
import { ref } from 'vue';

export default {
  setup() {
    // Reactive state using the Composition API
    const count = ref(0);

    // Method to increment the count
    function increment() {
      count.value++;
    }

    // Expose to template
    return {
      count,
      increment,
    };
  },
};
</script>

<style scoped>
.vue-container {
  font-family: sans-serif;
  padding: 2rem;
  text-align: center;
  border: 1px solid #42b983; /* Vue green */
  border-radius: 8px;
  background-color: rgba(16, 16, 24, 0.5);
  color: #E0E0E6;
}
button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>