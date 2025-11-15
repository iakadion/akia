# The AX Organizational Philosophy

The structure of the `akia` repository, and all projects within the AKADION ecosystem, follows a set of principles known as the **AX Philosophy**. This philosophy is designed to maximize developer efficiency, reduce cognitive load, and maintain a clean, accessible project structure.

## Core Principles

1.  **Eliminate the `src` Directory:** The `src` directory is an unnecessary layer of nesting in most projects. Core application logic is placed closer to the root to reduce path complexity.

2.  **Maximum of 10 Root Directories:** A project should not have more than 10 directories at the root level. This forces a deliberate and thoughtful organization of files and prevents sprawling, confusing structures.

3.  **Two-Letter Directory Abbreviations:** To keep paths short and consistent, standard two-letter abbreviations are used for common directory types.

## Standard AX Directories

-   `dc`: **Documents**. Contains all supplementary documentation files (`.md`).
-   `cd`: **Code Examples**. Contains well-commented, runnable examples and implementation showcases.
-   `md`: **Modules**. Contains modular, standalone components of the framework (e.g., `ak-react.js`).
-   `as`: **Assets**. Contains static assets like images, fonts, etc. (Not used in the main `akia` repo, but part of the philosophy).
-   `tl`: **Tools**. Contains utility scripts for development, linting, etc.

By adhering to this simple set of rules, developers can navigate any project in the ecosystem with ease, as the structure is always predictable and efficient.