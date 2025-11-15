// This is an example of a simple Lit component.
// AKIA.js can transpile this file and its modern JavaScript syntax,
// resolving the 'lit' import from a CDN via an import-map.

// Lit imports are typically handled via an import-map in index.html
// pointing to a CDN like unpkg or esm.sh.
import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('lit-greeting')
export class LitGreeting extends LitElement {
  // Define component properties.
  @property({ type: String })
  name = 'AKIA.js';

  // Define scoped styles for the component.
  static styles = css`
    .lit-container {
      font-family: sans-serif;
      padding: 2rem;
      text-align: center;
      border: 1px solid #325cff; /* Lit blue */
      border-radius: 8px;
      background-color: rgba(16, 16, 24, 0.5);
      color: #E0E0E6;
    }
    p {
      color: #325cff;
      font-weight: bold;
    }
  `;

  // The render function that returns the component's template.
  render() {
    return html`
      <div class="lit-container">
        <h1>Hello from Lit!</h1>
        <p>Welcome, ${this.name}!</p>
      </div>
    `;
  }
}

// After AKIA.js processes this file, you can use the component
// in your HTML like this:
// <lit-greeting name="Developer"></lit-greeting>
