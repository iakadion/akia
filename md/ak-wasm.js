
/**
 * AKIA.js - Modular Component for WebAssembly (Wasm)
 *
 * This module contains helper functions for loading and instantiating
 * WebAssembly modules, simplifying the interaction between JavaScript
 * and high-performance Wasm code.
 *
 * @version 1.0.0
 * @author AKADION
 */

/**
 * Loads and instantiates a WebAssembly module from a given URL.
 * @param {string} url The path to the .wasm file.
 * @param {object} importObject An object containing values to be imported into the new Wasm instance.
 * @returns {Promise<WebAssembly.WebAssemblyInstantiatedSource>} A promise that resolves to the instantiated module.
 */
export async function loadWasmModule(url, importObject = {}) {
    console.log(`[ak-wasm] Loading and instantiating Wasm module from: ${url}`);

    try {
        // WebAssembly.instantiateStreaming is the most efficient way to
        // load and compile a Wasm module. It compiles the module while
        // the underlying bytes are still being downloaded.
        const instantiatedSource = await WebAssembly.instantiateStreaming(
            fetch(url), 
            importObject
        );
        
        console.log(`[ak-wasm] Module ${url} instantiated successfully.`);
        return instantiatedSource;

    } catch (error) {
        console.error(`[ak-wasm] Failed to load Wasm module: ${error}`);
        // Fallback for environments that don't support instantiateStreaming
        // (like some server-side environments or older browsers).
        console.log('[ak-wasm] Falling back to ArrayBuffer instantiation...');
        try {
            const response = await fetch(url);
            const bytes = await response.arrayBuffer();
            const instantiatedSource = await WebAssembly.instantiate(bytes, importObject);
            console.log(`[ak-wasm] Module ${url} instantiated successfully via fallback.`);
            return instantiatedSource;
        } catch (fallbackError) {
             console.error(`[ak-wasm] Fallback instantiation also failed: ${fallbackError}`);
             throw fallbackError;
        }
    }
}
