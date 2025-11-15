// This is an example of a script using Node.js-style APIs.
// AKIA.js provides browser-compatible polyfills for a subset of
// Node.js core modules, allowing this code to run directly
// in the browser without any bundling.

// --- 'process' module polyfill ---
// AKIA.js can provide a `process` object with browser-relevant info.
if (typeof process !== 'undefined') {
    console.log('AKIA Polyfill - process.platform:', process.platform); // e.g., 'browser'
    console.log('AKIA Polyfill - process.env.NODE_ENV:', process.env.NODE_ENV); // e.g., 'development'
} else {
    console.log('`process` object not polyfilled by AKIA.js in this context.');
}

// --- 'Buffer' module polyfill ---
// The `Buffer` global is polyfilled to handle binary data.
try {
    const buf = Buffer.from('Hello from AKIA.js Buffer!', 'utf8');
    console.log('AKIA Polyfill - Buffer created:', buf);
    console.log('AKIA Polyfill - Buffer to string:', buf.toString('hex'));
} catch (e) {
    console.log('`Buffer` is not available. AKIA.js polyfill might not be loaded.');
}


// Final message to show in the browser console.
console.log('Node.js API example executed successfully in the browser via AKIA.js!');
