
// This is the custom application entry point specified in
// the `akiaConfig` object in `advanced-config-example.html`.

// AKIA.js has loaded this script manually based on the configuration.
// Now, we can run any JavaScript we want.

function main() {
    console.log("Custom app script is running, as directed by akiaConfig!");

    const rootElement = document.getElementById('root');

    if (rootElement) {
        rootElement.innerHTML = `
            <p style="color: #4ade80;">
                Hello from custom-app.js!
            </p>
            <p style="color: #8a8a9e; font-size: 0.9rem;">
                This content was rendered because AKIA.js was configured manually to load this specific file.
            </p>
        `;
    }
}

// Run the main function.
main();
