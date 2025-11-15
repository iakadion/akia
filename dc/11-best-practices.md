# Best Practices for AKIA.js

To get the most out of AKIA.js, follow these recommendations for performance, organization, and debugging.

## 🚀 Performance Optimization

-   **Leverage Browser Caching:** AKIA.js uses an intelligent blob caching system to avoid re-transpiling unchanged files on subsequent page loads. Ensure browser caching is enabled during development for the best experience.
-   **Keep Projects Focused:** For development and prototyping, AKIA.js is incredibly fast. For very large-scale production applications, a traditional build step is still recommended to produce a highly optimized, minified, and tree-shaken bundle.
-   **Disable Logging in Production:** If you use AKIA.js in a production-like environment, set `feedbackAndLogging: false` in your `akiaConfig` to prevent console operations from impacting performance.

## 📂 Code Organization

-   **Follow Standard Naming:** To leverage the powerful automatic discovery feature, name your entry files with common conventions like `app.tsx`, `index.vue`, or `main.js`. Place them in the same directory as your `index.html` or in a clearly structured subdirectory.
-   **Use Relative Paths:** When importing modules, use relative paths (`./components/Button.tsx`). AKIA's dependency resolver is optimized to trace these connections efficiently.
-   **Monorepo Structures:** For more complex projects, you can define multiple entry points in the `akiaConfig` to orchestrate rendering across different parts of a larger application.

## 🐛 Debugging Transpiled Code

-   **Use Browser DevTools:** Modern browsers are excellent at debugging. Transpiled code executed via Blob URLs will appear in your browser's "Sources" tab. You can set breakpoints and inspect variables as you would with regular JavaScript.
-   **Check the Console:** AKIA.js provides informative error messages. If a transpilation fails, the console will often contain detailed output from the underlying engine (e.g., Babel or TypeScript compiler), pointing you to the exact syntax error.
-   **Isolate Issues:** If you suspect an issue is with the transpilation of a specific file, try to create a minimal reproduction case. This can help identify if it's a code issue or a limitation in the transpilation engine.

## 🧩 Modular vs. Full Framework

-   **Full Framework (Default):** Use the standard `akia.js` script for developing entire applications. Its automatic discovery and dependency resolution make it ideal for a seamless, build-free workflow.
-   **Modular Components (`md/`):** Use the modular `ak-*.js` files when you need to integrate a specific transpilation capability into an existing JavaScript project without using the full framework's discovery and rendering logic.
