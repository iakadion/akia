// This is an example of a React application using Material-UI components.
// AKIA.js will resolve the MUI imports using its internal CDN mapping or an
// import-map defined in your HTML, then transpile and render this file.

// Imports from React and Material-UI.
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
// Note: In a real AKIA project, these imports would be resolved
// automatically from a CDN like unpkg or esm.sh via an import map.
// e.g., import Button from '@mui/material/Button';

// Mock components for this standalone example.
// FIX: Explicitly type props as `any` and simplify mock component definitions to resolve type inference errors related to the `children` prop.
const Button = (props: any) => <button {...props} />;
const Slider = (props: any) => <input type="range" {...props} />;
const Typography = (props: any) => <p {...props} />;

const MuiShowcase = () => {
    const [sliderValue, setSliderValue] = useState(50);

    const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSliderValue(Number(event.target.value));
    };

    return (
        <div style={{ padding: '2rem', border: '1px solid #0288d1', borderRadius: '8px', background: 'rgba(16, 16, 24, 0.5)', maxWidth: '400px', margin: '2rem auto' }}>
            <Typography style={{ color: '#E0E0E6', fontSize: '1.2rem', fontWeight: 'bold' }}>
                Material-UI Showcase
            </Typography>
            <Typography style={{ color: '#8A8A9E', fontSize: '0.9rem' }}>
                Rendered by AKIA.js
            </Typography>
            
            <div style={{ margin: '1.5rem 0' }}>
                <Button 
                  style={{
                    background: '#0288d1', color: 'white', border: 'none', 
                    padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer'
                  }}
                  onClick={() => alert('Button clicked!')}
                >
                    Primary Button
                </Button>
            </div>

            <div>
                <Typography style={{ color: '#E0E0E6', marginBottom: '0.5rem' }}>
                    Slider Value: {sliderValue}
                </Typography>
                <Slider
                    value={sliderValue}
                    onChange={handleSliderChange}
                />
            </div>
        </div>
    );
};

// Standard React 18 mounting logic.
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<MuiShowcase />);