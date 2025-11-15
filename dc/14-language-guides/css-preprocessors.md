
# CSS Preprocessors Guide (SASS & LESS)

AKIA.js extends its real-time transpilation capabilities to popular CSS preprocessors, allowing you to write styled, nested, and variable-driven CSS directly in the browser.

## How it Works

When AKIA.js discovers a `.scss`, `.sass`, or `.less` file linked from your HTML or imported into a component, it initiates a specialized styling pipeline.

1.  **Detection:** The framework identifies the file by its extension.
2.  **Fetching Content:** The raw text content of the preprocessor file is fetched.
3.  **In-Browser Compilation:** The content is passed to a browser-compatible version of the respective compiler (e.g., a WebAssembly port of `Sass` or the official `less.js` library). This compilation happens on-the-fly.
4.  **CSS Injection:** The compiler's output, which is standard, browser-readable CSS, is then injected into the document's `<head>` within a `<style>` tag.

This entire process is automated, providing the benefits of CSS preprocessors without requiring a local setup or build step.

## Example: A SASS (`.scss`) File

This example demonstrates variables and nesting, which AKIA.js will transpile into standard CSS.

```scss
// file: styles.scss

// Define variables
$primary-color: #818cf8;
$font-stack: 'Manrope', sans-serif;

// Use variables and nesting
body {
  font-family: $font-stack;

  .card {
    background-color: #101018;
    border: 1px solid $primary-color;
    padding: 1rem;

    h1 {
      color: $primary-color;
      font-size: 1.5rem;
    }
  }
}
```

AKIA.js would process this and inject the following compiled CSS into the page:

```css
body {
  font-family: "Manrope", sans-serif;
}
body .card {
  background-color: #101018;
  border: 1px solid #818cf8;
  padding: 1rem;
}
body .card h1 {
  color: #818cf8;
  font-size: 1.5rem;
}
```
