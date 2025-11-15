# Python Language Guide

AKIA.js brings the power and simplicity of Python to the web by integrating with the **Pyodide** project. This allows you to run Python code, including scientific computing libraries like NumPy and Pandas, directly in the browser.

## How it Works: Pyodide Integration

AKIA.js does not transpile Python to JavaScript. Instead, it acts as an intelligent loader and runtime environment for Pyodide, a port of CPython to WebAssembly.

1.  **Pyodide Initialization:** When a Python script or module is detected, AKIA.js loads and initializes the Pyodide runtime. This is a one-time setup process per page load.
2.  **Code Execution:** The Python code is then passed to the Pyodide engine for execution. The code runs in a complete Python environment within a Web Worker, preventing it from blocking the main UI thread.
3.  **JavaScript Bridge:** AKIA.js provides a seamless two-way communication bridge. You can call Python functions from your JavaScript code and pass data back and forth. Similarly, your Python code can access browser APIs (like `document` and `window`) through Pyodide's `js` module.

## Example: Manipulating the DOM with Python

This example shows how you can write a Python script that interacts with the web page's DOM. AKIA.js would load this script and execute it.

```python
# file: app.py

# Import the 'js' module provided by Pyodide to access JavaScript APIs
import js

# Get the main container element from the DOM
output_div = js.document.getElementById('output')

# Create a list of items
items = ["React", "Vue", "Svelte", "and now Python!"]

# Generate an HTML string
html_content = "<h2>Languages Supported by AKIA.js:</h2><ul>"
for item in items:
    html_content += f"<li>{item}</li>"
html_content += "</ul>"

# Set the inner HTML of the container
output_div.innerHTML = html_content

print("Python script has finished executing and updated the DOM.")
```
