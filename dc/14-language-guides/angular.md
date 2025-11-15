
# Angular Language Guide

AKIA.js supports the real-time transpilation of Angular components written in TypeScript. This allows for rapid prototyping and development of Angular applications directly in the browser.

## How it Works: Decorator-Based Transpilation

Transpiling Angular is a complex process due to its reliance on TypeScript decorators (`@Component`, `@Injectable`, etc.) and a sophisticated dependency injection system. AKIA.js handles this through the following steps:

1.  **TypeScript Transpilation:** The `.ts` file is first processed by a TypeScript transpiler. Crucially, this step is configured to emit metadata for the decorators, preserving the information Angular's runtime needs.
2.  **Decorator Preservation:** The transpiler is configured with plugins (e.g., `@babel/plugin-proposal-decorators`) to ensure that decorator syntax is correctly transformed into standard JavaScript that retains the associated metadata.
3.  **Dependency Resolution:** `import` statements for Angular's core libraries (e.g., `@angular/core`, `@angular/common`) are resolved via CDN using an import map. This ensures the Angular runtime is available in the browser.
4.  **Zone.js & Runtime:** AKIA.js ensures that Angular's prerequisites, like `zone.js`, are loaded, and it bootstraps the application's root component, enabling Angular's change detection and rendering engine.
5.  **Blob Execution:** The final, transpiled JavaScript code is executed as a Blob URL, launching the Angular application.

**Note:** Real-time Angular transpilation is a highly advanced feature. While powerful for development, a traditional Ahead-of-Time (AOT) compilation step with the Angular CLI is recommended for production builds to achieve the best performance and smallest bundle sizes.

## Example: An Angular Counter Component

This example shows a standard Angular component that AKIA.js can transpile and render.

```typescript
// file: app.component.ts

// Imports are resolved from a CDN via an import-map.
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="angular-card">
      <h1>{{ title }}</h1>
      <p>The button has been clicked {{ clickCount }} times.</p>
      <button (click)="increment()">Click Me</button>
    </div>
  `,
  styles: [`
    .angular-card {
      padding: 1.5rem;
      border: 1px solid #dd0031; /* Angular Red */
      border-radius: 8px;
    }
    button {
      background-color: #dd0031;
      color: white;
    }
  `]
})
export class AppComponent {
  title = 'Angular with AKIA.js';
  clickCount = 0;

  increment() {
    this.clickCount++;
  }
}
```
