// This is an example of a simple React application file.
// AKIA.js can discover this file (e.g., if named app.tsx) and
// transpile it in real-time, directly in the browser.

// Standard React and ReactDOM imports.
// AKIA.js will resolve these using its internal CDN mapping or an import-map in your HTML.
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// A simple functional component with state.
const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <div style={{ padding: '2rem', textAlign: 'center', border: '1px solid #333', borderRadius: '8px', background: 'rgba(16, 16, 24, 0.5)' }}>
            <h2 style={{ color: '#E0E0E6' }}>React Counter</h2>
            <p style={{ color: '#8A8A9E' }}>Current count: {count}</p>
            <button 
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                background: '#818cf8',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
              onClick={() => setCount(count + 1)}
            >
                Increment
            </button>
        </div>
    );
};

// The main App component.
const App = () => {
    return (
        <div style={{ fontFamily: 'sans-serif', color: '#E0E0E6' }}>
            <h1 style={{ textAlign: 'center' }}>Hello from AKIA.js!</h1>
            <p style={{ textAlign: 'center', color: '#8A8A9E' }}>This entire React application is running without any build process.</p>
            <br/>
            <Counter />
        </div>
    );
};

// Standard React 18 mounting logic.
// AKIA.js ensures a DOM element with id="root" is available.
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);