import styleSheet from "./index.css?raw";
// add font-family

export function initButtonCustomElement() {
  class ButtonComponent extends HTMLElement {
    constructor() {
      super();
      this.isOutlined = false;
      this.attachShadow({ mode: "open" });
    }
    isOutlined: boolean;
    render(shadowRoot: ShadowRoot, elClass: string) {
      const style = document.createElement("style");
      style.textContent = styleSheet;

      const buttonEl = document.createElement("button");
      buttonEl.textContent = this.textContent;
      buttonEl.className = elClass;

      shadowRoot.appendChild(style);
      shadowRoot.appendChild(buttonEl);
    }
    connectedCallback() {
      if (!this.shadowRoot)
        return console.log("ERR: ShadowDoom has not been attached");

      //   reading attributes
      const buttonType = this.getAttribute("button-type");
      if (buttonType === "outlined") {
        this.isOutlined = true;
      }

      //   MUST CALL AN EVENT???
      this.render(this.shadowRoot, buttonType || "primary");
    }
  }
  customElements.define("button-custom-element", ButtonComponent);
}
