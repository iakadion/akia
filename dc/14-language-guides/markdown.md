
# Markdown Rendering Guide

AKIA.js includes a utility for fetching and rendering Markdown (`.md`) files as HTML, making it an excellent tool for building documentation sites or rendering rich text content without a complex backend.

## How it Works

1.  **File Detection:** When instructed to load a `.md` file (either as an entry point or via a custom application logic), AKIA.js recognizes the extension.
2.  **Fetch Content:** The raw Markdown text is fetched from the file.
3.  **In-Browser Parsing:** The text is passed to a lightweight, browser-compatible Markdown parser (conceptually similar to `marked.js` or `showdown.js`).
4.  **HTML Injection:** The parser converts the Markdown into a standard HTML string. AKIA.js then injects this HTML into a specified container element in the DOM.

This process allows for dynamic, client-side rendering of Markdown content, perfect for blogs, knowledge bases, or component documentation.

## Example Usage

Imagine you have a component that needs to display a README file.

**Markdown File (`component-readme.md`):**
```markdown
# My Awesome Component

This is a simple button component with the following features:

- Customizable text
- Primary and secondary styles
- A cool hover effect!

### Usage
`
<my-button style="primary">Click Me</my-button>
`
```

**JavaScript to Render it:**
```javascript
// This script would be processed by AKIA.js
async function displayReadme() {
    const response = await fetch('./component-readme.md');
    const markdownText = await response.text();
    
    // Use the modular markdown component from AKIA.js
    const html = akia.markdown.toHTML(markdownText);
    
    document.getElementById('readme-container').innerHTML = html;
}

displayReadme();
```