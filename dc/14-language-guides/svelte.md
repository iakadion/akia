
# Svelte Language Guide

AKIA.js offers robust, real-time transpilation for Svelte, allowing developers to build reactive user interfaces with `.svelte` files directly in the browser, bypassing the traditional compile step.

## How it Works: Svelte Compilation

When AKIA.js processes a `.svelte` file, it executes a precise, multi-stage compilation pipeline inspired by the official Svelte compiler.

1.  **Parsing:** The component file is parsed into its three distinct sections: the `<script>` block, the markup (template), and the `<style>` block.
2.  **Script Analysis:** The JavaScript or TypeScript within the `<script>` block is analyzed. AKIA.js understands Svelte's reactivity model, including reactive declarations (`$:`), stores, and props.
3.  **Template Compilation:** The component's markup is compiled into highly efficient, imperative JavaScript DOM manipulation instructions. This is the core of Svelte's performance, as it avoids using a virtual DOM.
4.  **Style Scoping:** The CSS in the `<style>` block is processed. AKIA.js emulates Svelte's scoping by adding a unique class to the component's elements and rewriting the CSS selectors to target that class, ensuring styles do not leak globally.
5.  **Component Assembly:** The compiled parts are assembled into a standard JavaScript class representing the final, renderable Svelte component.
6.  **Blob Execution:** This final JavaScript class is executed via a Blob URL, making the component ready to be instantiated in your application.

## Example: A Reactive Svelte Component

This example showcases a standard Svelte component with reactive state and event handling. AKIA.js transpiles this entire file on-the-fly.

```svelte
<!-- file: Counter.svelte -->
<script>
    // Reactive state is declared with 'let'.
    let count = 0;

    // A reactive statement that runs whenever 'count' changes.
    $: doubled = count * 2;

    function handleClick() {
        count += 1;
    }
</script>

<div class="svelte-card">
    <h2>Svelte Counter</h2>
    <p>The count is: {count}</p>
    <p>The doubled count is: {doubled}</p>
    <button on:click={handleClick}>Click Me</button>
</div>

<style>
    .svelte-card {
        padding: 1.5rem;
        border: 1px solid #ff3e00; /* Svelte Orange */
        border-radius: 8px;
        text-align: center;
    }
    button {
        background-color: #ff3e00;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
    }
</style>
```
