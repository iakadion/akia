<!--
This is an example of a Svelte component.
AKIA.js can discover this file (e.g., if named app.svelte) and
transpile it in real-time.
-->

<script>
    // Svelte's reactive declarations are simple and powerful.
    let count = 0;

    function increment() {
        count += 1;
    }
</script>

<main>
    <div class="svelte-container">
        <h1>Hello from Svelte and AKIA.js!</h1>
        <p>Current count is: {count}</p>
        <button on:click={increment}>
            Increment
        </button>
    </div>
</main>

<style>
    .svelte-container {
        font-family: sans-serif;
        padding: 2rem;
        text-align: center;
        border: 1px solid #ff3e00; /* Svelte orange */
        border-radius: 8px;
        background-color: rgba(16, 16, 24, 0.5);
        color: #E0E0E6;
    }
    button {
        margin-top: 1rem;
        padding: 0.5rem 1rem;
        background-color: #ff3e00;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
</style>
