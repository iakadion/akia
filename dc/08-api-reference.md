# API & Implementation

AKIA.js is designed for flexibility, allowing developers to integrate it in a way that best suits their project's needs. From a simple, zero-config setup to a fully manual, modular approach, the API provides complete control.

## Method 1: Direct Repository Integration (CDN)

The simplest and most common method. By linking directly to `akia.js` from its repository, you get CDN-equivalent functionality with automatic updates.

```html
<!-- GitHub Repository CDN -->
<script src="https://github.com/iakadion/akia/raw/main/akia.js"></script>

<!-- GitLab Repository CDN (Alternative) -->
<script src="https://gitlab.com/akadion/akia/-/raw/main/akia.js"></script>
```

In this mode, AKIA.js will operate automatically, discovering and transpiling your code without any further configuration.

## Method 2: Modular Implementation

For advanced use cases or integration into existing JavaScript projects, you can use modular components from the `md/` directory. This gives you direct access to the transpilation engine for a specific language.

```javascript
// In your custom script
import { transpileReact } from './md/ak-react.js';

const tsxCode = `const App = () => <h1>Hello from a module!</h1>;`;
const transpiledCode = await transpileReact(tsxCode);

// Logic to create a script tag from a blob and append it to the DOM
const blob = new Blob([transpiledCode], { type: 'text/javascript' });
const script = document.createElement('script');
script.src = URL.createObjectURL(blob);
document.body.appendChild(script);
```

## Method 3: External JavaScript Integration

You can control AKIA.js programmatically by defining the `akiaConfig` object *before* the main script is included. This allows you to command the framework by setting its initial properties.

```html
<script>
    // Define the configuration object
    const akiaConfig = {
        automaticFileDiscovery: false,
        entryPoints: ['/path/to/my/app.svelte'],
        feedbackAndLogging: true,
    };
</script>
<script src="https://github.com/iakadion/akia/raw/main/akia.js"></script>
```

This hybrid approach combines the power of the full framework with the granular control of manual configuration. See the **[Configuration](./02-configuration.md)** guide for a full list of `akiaConfig` properties.
