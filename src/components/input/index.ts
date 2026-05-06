import styleSheet from "./index.css?raw";

// estaria bueno que el input tenga un metodo para devolver el value
export class InputComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    const input = document.createElement("input");
    this.inputEl = input;
  }
  labelAttribute = "Label";
  inputPlaceHolder = "Placeholder";
  inputId = "input";
  inputEl: HTMLInputElement;
  getInputValue() {
    return this.inputEl.value;
  }
  render(shadowRoot: ShadowRoot) {
    const style = document.createElement("style");
    style.textContent = styleSheet;

    const label = document.createElement("label");
    label.textContent = this.labelAttribute;

    this.inputEl.placeholder = this.inputPlaceHolder;
    this.inputEl.id = this.inputId;

    shadowRoot.appendChild(label);
    shadowRoot.appendChild(this.inputEl);
    shadowRoot.appendChild(style);
  }
  connectedCallback() {
    if (!this.shadowRoot) return console.log("no existe shadowDoom");

    //   read attributes

    if (this.hasAttribute("label")) {
      this.labelAttribute = this.getAttribute("label") as string;
    }
    if (this.hasAttribute("input-placeholder")) {
      this.inputPlaceHolder = this.getAttribute("input-placeholder") as string;
    }
    if (this.hasAttribute("input-id")) {
      this.inputId = this.getAttribute("input-id") as string;
    }

    this.render(this.shadowRoot as ShadowRoot);
  }
}

export function initInputCustomElement() {
  customElements.define("input-custom-element", InputComponent);
}
