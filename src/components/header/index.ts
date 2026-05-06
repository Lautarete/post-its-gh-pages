import styleSheet from "./index.css?raw";
export class HeaderComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  render(shadowRoot: ShadowRoot) {
    shadowRoot.innerHTML = `
        <header>
          <h4>Header</h4>
        </header>
      `;

    //   adding styles
    const styleEl = document.createElement("style");
    styleEl.textContent = styleSheet;
    shadowRoot.appendChild(styleEl);
  }

  connectedCallback() {
    if (!this.shadowRoot) return;
    this.render(this.shadowRoot as ShadowRoot);
    //   connectedCallback debe escuchar propiedades y csas asi
  }
}
export function initHeaderCustomElement() {
  customElements.define("header-custom-element", HeaderComponent);
}
