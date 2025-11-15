// This is an example of a simple Angular component file.
// AKIA.js can transpile this TypeScript file and, assuming a compatible
// Angular runtime is loaded, render the component.

// AKIA.js resolves these imports from a CDN or import-map.
import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <div class="angular-container">
      <h2>Angular Counter</h2>
      <p>The current count is: {{ count }}</p>
      <button (click)="increment()">Increment</button>
    </div>
  `,
  styles: [`
    .angular-container {
      font-family: sans-serif;
      padding: 2rem;
      text-align: center;
      border: 1px solid #dd0031; /* Angular red */
      border-radius: 8px;
      background-color: rgba(16, 16, 24, 0.5);
      color: #E0E0E6;
    }
    button {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background-color: #dd0031;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class CounterComponent {
  count = 0;

  increment() {
    this.count++;
  }
}
