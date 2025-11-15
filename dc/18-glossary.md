# Glossary of Terms

This glossary defines key terms and concepts specific to the AKIA.js framework and the broader AKADION ecosystem.

---

### **AKADION Ecosystem**
A suite of integrated developer tools created by AKADION, including AKIA.js, UIKKA, OWNI, and AKASH. All tools are designed to work together and follow the AX Philosophy.

### **AKIA.js**
A revolutionary singleton JavaScript framework for real-time, in-browser transpilation of over 40 programming languages, eliminating the need for traditional build tools.

### **AX Philosophy**
A strict organizational methodology for structuring repositories. Key principles include a maximum of 10 root-level directories, no `src` folder, and two-letter abbreviations for common directories (`dc`, `cd`, `md`, etc.).

### **Blob URL**
A URL created by JavaScript that points to a `Blob` object (a file-like object of raw data). AKIA.js uses Blob URLs to execute transpiled code in the browser, providing a secure and performant method for running dynamic scripts.

### **Cascading Transpilation Engine**
The core transpilation system of AKIA.js. For each language, it uses a sequence of ten distinct methods, from most performant to most compatible. It tries each method in order, stopping at the first one that succeeds, guaranteeing a successful render in any environment.

### **Entry Point**
The main file of an application where execution begins (e.g., `app.tsx`, `index.vue`). AKIA.js can detect these automatically or be configured to use a specific file.

### **Intelligent Questionnaire**
An interactive configuration mode where AKIA.js prompts the developer with questions in the browser console to determine the project's setup, such as entry points and file sequences.

### **Modular Component (`ak-*.js`)**
A standalone JavaScript file from the `md/` directory that contains the specialized transpilation logic for a single language (e.g., `ak-react.js`). These can be used independently of the main framework.

### **Repository-as-CDN**
The distribution model where the main `akia.js` script is served directly from its official GitHub or GitLab repository, providing CDN-equivalent performance and versioning without a separate hosting service.

### **Singleton Framework**
An architectural design where only one instance of the framework exists. Including the `akia.js` script tag once is enough to initialize the entire real-time environment for the page.

### **Transpilation**
The process of converting source code written in one programming language into equivalent source code in another language. AKIA.js performs this process in real-time, directly in the user's browser.
