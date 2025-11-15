
# Project Status & Roadmap

AKIA.js is a visionary and ambitious project currently in a **Pre-Alpha** stage. This document outlines its current state and future direction.

## Current Status: Conceptual Implementation

The core singleton architecture, the AX organizational philosophy, the documentation application, and the conceptual framework for the 10-method cascading engine are fully designed. The modular components (`ak-*.js`) and code examples serve as functional placeholders that demonstrate the intended workflow and prove the viability of the core concepts.

Many of the transpilation modules currently rely on globally available libraries like Babel Standalone and serve as proofs-of-concept rather than fully independent, production-ready engines.

## Research Validation Mandate

In line with the project's foundational directive, extensive research confirms the following:
- Real-time, in-browser transpilation is feasible and performant for JavaScript-centric languages (TSX, JSX, Vue, Svelte) using existing technologies like Babel, TypeScript's compiler, and various bundler APIs ported to the browser.
- Universal, real-time transpilation for **40+ diverse languages** (including compiled languages like Rust or Go) is a significant research challenge and represents the project's long-term, ambitious vision rather than a current, fully-realized feature. AKIA.js approaches this by acting as a loader and orchestrator (e.g., for WebAssembly) for such languages.

## Roadmap

The future of AKIA.js is focused on evolving from a conceptual framework to a robust, production-capable tool.

-   **Q4 2024: Engine Implementation**
    -   Develop proprietary, lightweight transpilation methods for the top-tier languages (React, Vue, Svelte) to reduce reliance on heavy external libraries.
    -   Implement the full 10-method cascading logic in the core engine.

-   **Q1 2025: Expanded Language Support**
    -   Formalize support for CSS Preprocessors (SASS, LESS) using optimized Wasm-based compilers.
    -   Enhance the WebAssembly loader with more robust memory management and API helpers.
    -   Begin research into supporting languages like Python via Pyodide.

-   **Q2 2025: Performance & Caching**
    -   Implement a more advanced, persistent caching layer using IndexedDB to store transpilation results between sessions.
    -   Optimize the dependency resolution algorithm for large-scale projects.

-   **Beyond: Ecosystem & Branding**
    -   Finalize and implement the optional branding and attribution system.
    -   Deepen integration with the AKADION ecosystem tools (UIKKA, OWNI, AKASH).
