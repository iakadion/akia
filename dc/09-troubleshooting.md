# Troubleshooting Guide

Encountering an issue? Here are solutions to some common problems.

### My application file is not being detected.

If AKIA.js doesn't seem to be running your code, check the following:

1.  **File Naming:** By default, AKIA.js looks for common entry point names like `app.tsx`, `index.tsx`, `main.jsx`, `app.vue`, etc., in the same directory as your `index.html`. Ensure your main file uses one of these names.
2.  **File Location:** Make sure your entry file is accessible relative to your `index.html`.
3.  **Manual Configuration:** If you use a non-standard name or location, you must configure it manually. Disable automatic discovery and specify the entry point:

    ```html
    <script>
        const akiaConfig = {
            automaticFileDiscovery: false,
            entryPoints: ['/path/to/your/file.js'],
        };
    </script>
    <script src="./akia.js"></script>
    ```

### Console shows "Transpilation failed for [file]".

This can happen if the file contains syntax that none of the 10 transpilation methods could resolve.

1.  **Check for Syntax Errors:** The most common cause is a simple typo or syntax error in your code. Open your browser's developer console for more detailed error messages from the underlying transpiler (e.g., Babel).
2.  **Unsupported Library:** You might be importing a library that relies heavily on Node.js-specific APIs that are not polyfilled by AKIA.js. Look for browser-compatible versions of the library.
3.  **Report the Issue:** If you believe the syntax is valid, you may have found an edge case. Consider reporting it on the official repository's issue tracker.

### The application is running slowly.

Real-time transpilation is powerful but can be resource-intensive on very large projects.

1.  **Check Project Size:** AKIA.js is best suited for small to medium-sized applications in a development context. For large-scale production apps, a traditional build step is still recommended for optimal performance.
2.  **Browser Cache:** Ensure your browser caching is enabled. AKIA.js uses an intelligent blob caching system to avoid re-transpiling unchanged files. A disabled cache will force transpilation on every page load.
3.  **Feedback & Logging:** In your `akiaConfig`, set `feedbackAndLogging: false` for a slight performance boost, as it reduces console operations.
