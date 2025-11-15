# Installation Guide

AKIA.js is designed for simplicity and flexibility. You can integrate it into your project using several methods, from a simple script tag to modular imports.

## Method 1: The Standard CDN (Recommended)

This is the fastest and simplest way to get started. By linking directly to the main script file in the official repository, you get CDN-equivalent performance and automatic updates.

1.  **Create an `index.html` file.**
2.  **Add a container element** for your application (e.g., `<div id="root"></div>`).
3.  **Add the script tag** pointing to the `akia.js` file on GitHub or GitLab.

```html
<!DOCTYPE html>
<html>
<head>
    <title>My AKIA.js App</title>
</head>
<body>
    <div id="root"></div>

    <!-- GitHub Repository CDN -->
    <script src="https://github.com/iakadion/akia/raw/main/akia.js"></script>

    <!-- GitLab Repository CDN (Alternative) -->
    <!-- <script src="https://gitlab.com/akadion/akia/-/raw/main/akia.js"></script> -->
</body>
</html>
```

With this setup, AKIA.js will automatically activate and begin its discovery process to find and render your application.

## Method 2: Local Copy

For offline development or if you wish to lock the framework to a specific version, you can download `akia.js` and serve it locally.

1.  Download the `akia.js` file from the repository.
2.  Place it in your project directory.
3.  Update the `src` attribute in your script tag to point to the local file.

```html
<!-- Assumes akia.js is in the same folder as index.html -->
<script src="./akia.js"></script>
```

## Method 3: Modular Implementation (Advanced)

For specialized use cases, you may only need the transpilation engine for a specific language. AKIA.js provides modular components (`ak-*.js` files) in the `md/` directory.

This method requires manual configuration and is intended for advanced users who want to integrate AKIA's engine into an existing JavaScript project.

```javascript
// In your custom script
import { transpileVue } from './md/ak-vue.js';

const vueCode = '<template><h1>Hello from a module!</h1></template>';

// The modular component exposes the core transpilation function
const transpiledCode = await transpileVue(vueCode);

// ... logic to create a blob and render the code ...
```

Further details on the modular API will be available in the API Reference documentation.