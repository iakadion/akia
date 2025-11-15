# React & TSX Language Guide

AKIA.js provides first-class, real-time support for the entire React ecosystem, including JSX and TypeScript (TSX). It allows you to build complex React applications directly in the browser without any build tools.

## How it Works

When AKIA.js discovers a `.jsx` or `.tsx` file, it routes it through a specialized transpilation pipeline.

1.  **Dependency Resolution:** AKIA first traces all `import` statements. It resolves imports for React itself (e.g., `import React from 'react'`) by mapping them to a CDN-hosted version of the library via an import map. Relative imports (`./components/Button`) are added to the dependency tree to be processed.
2.  **TypeScript Transpilation:** For `.tsx` files, the code is first processed by a TypeScript transpiler to strip out type annotations.
3.  **JSX Transformation:** The code (now effectively JSX) is then transformed using a Babel-like engine with the React preset. This converts the JSX syntax into standard JavaScript `React.createElement` calls.
4.  **Blob Execution:** The final, pure JavaScript code is converted into a Blob URL and executed by the browser.

## Key Features Support

-   **Hooks:** `useState`, `useEffect`, `useContext`, and all other standard React Hooks work out-of-the-box.
-   **Components:** Both functional and class-based components are fully supported.
-   **Context API:** React's Context API for state management is fully functional.
-   **CSS-in-JS:** Libraries like Styled Components or Emotion can be used, as long as they are imported from a browser-compatible CDN.
-   **React 18:** The framework is compatible with modern React features, including concurrent rendering.

## Example: A Data Fetching Component

Here is a more advanced example of a React component that fetches data from an API. AKIA.js handles the transpilation and rendering seamlessly.

```tsx
// file: PostFetcher.tsx
import React, { useState, useEffect } from 'react';

const PostFetcher = () => {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/1')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                setPost(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    }, []); // Empty dependency array means this runs once on mount

    if (loading) return <p>Loading post...</p>;
    if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

    return (
        <div>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
        </div>
    );
};

export default PostFetcher;
```
