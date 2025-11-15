/**
 * AKIA.js - Modular Component for Python
 *
 * This module contains the logic for loading the Pyodide runtime
 * and executing Python code in the browser.
 *
 * @version 1.0.0
 * @author AKADION
 */

// URL for the Pyodide loader script
const PYODIDE_CDN_URL = 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js';

let pyodidePromise = null;

/**
 * Loads the Pyodide runtime. This is a singleton promise to ensure
 * Pyodide is only loaded once per page.
 * @returns {Promise<pyodide>} A promise that resolves to the Pyodide instance.
 */
async function loadPyodideRuntime() {
    if (!pyodidePromise) {
        console.log('[ak-python] Loading Pyodide runtime...');
        if (typeof loadPyodide === 'undefined') {
            // Dynamically load the Pyodide script
            await new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = PYODIDE_CDN_URL;
                script.onload = resolve;
                script.onerror = reject;
                document.head.appendChild(script);
            });
        }
        
        pyodidePromise = loadPyodide({
            // indexURL is the base URL for Pyodide packages
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/'
        });

        const pyodide = await pyodidePromise;
        console.log('[ak-python] Pyodide runtime loaded successfully.');
        return pyodide;
    }
    return pyodidePromise;
}

/**
 * Executes a string of Python code using the Pyodide runtime.
 * @param {string} sourceCode The Python code to execute.
 * @param {object} options Optional settings.
 * @returns {Promise<any>} A promise that resolves with the result of the Python code execution.
 */
export async function executePython(sourceCode, options = {}) {
    console.log('[ak-python] Executing Python source code...');
    
    try {
        const pyodide = await loadPyodideRuntime();
        
        // You can provide a globals object to the runPython function
        // to pass data from JS to Python.
        const result = pyodide.runPython(sourceCode, { globals: options.globals });
        
        console.log('[ak-python] Python execution complete.');
        return result;

    } catch (error) {
        console.error(`[ak-python] Error executing Python code: ${error}`);
        throw error;
    }
}
