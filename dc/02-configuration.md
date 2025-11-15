# Configuration

AKIA.js is powerful by default and configurable when you need it. It supports three primary methods of interaction, allowing you to move from zero-config to granular control seamlessly.

By default, all features are enabled (`true`).

## Interaction Methods

1.  **Automatic Discovery (Default):** In its default state, AKIA.js is a zero-configuration tool. It intelligently scans for common entry point files (like `app.tsx`, `index.vue`, `main.jsx`) and resolves dependencies automatically. For 90% of projects, this is all you need.

2.  **Intelligent Questionnaire:** This is an interactive configuration system embedded within `akia.js`. If the framework cannot find an entry point, or if specific configuration flags are set, it can prompt the user with questions directly in the browser's console to help set up the project. (This feature is under development).

3.  **Boolean Configuration Blocks:** For complete and declarative control, you can define a global `akiaConfig` object. Place this in a `<script>` tag *before* you include `akia.js`. This allows you to override any default behavior.

## The `akiaConfig` Object

Here is an example demonstrating some of the most common configuration options.

```html
<script>
    const akiaConfig = {
        // --- Core Behavior ---
        
        // Disable automatic scanning to specify an entry point manually.
        automaticFileDiscovery: false,
        
        // Provide a specific list of files to transpile and render, in order.
        entryPoints: ['/ui/Main.svelte'],

        // --- Features & Utilities ---

        // Mute all console feedback messages from AKIA for production.
        feedbackAndLogging: false, 

        // Selectively enable or disable integrated utilities.
        utilities: {
            tailwind: true, // Auto-configure Tailwind CSS
            icons: false,   // Disable built-in icon library support
        },

        // --- Branding ---

        // Disable the optional AKIA branding attribution (feature in development).
        brandIntegration: false,
    };
</script>
<script src="./akia.js"></script>
```

### Key Configuration Properties

-   `automaticFileDiscovery` (`boolean`): Toggles the automatic scanning for entry files. Default: `true`.
-   `entryPoints` (`string[]`): An array of paths to your application's entry files. Only used if `automaticFileDiscovery` is `false`.
-   `feedbackAndLogging` (`boolean`): Toggles informational console logs from the framework. Default: `true`.
-   `utilities` (`object`): An object to toggle integrated helper libraries and tools.
-   `brandIntegration` (`boolean`): Toggles the optional display of "Powered by AKIA.js" attribution. Default: `true`.