import styleSheet from "./index.css?raw";

export class TextComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.txtTagBytxtType = {
      title: "h1",
      subtitle: "h2",
      large: "p",
      body: "p",
    } as const;
    type TextType = keyof typeof this.txtTagBytxtType;
    // getTag() recibe un atributo de HTML y devuelve la etiqueta HTML correspondiente
    this.getTag = (attributeValue: TextType) =>
      this.txtTagBytxtType[attributeValue];
  }
  txtTagBytxtType: object;
  getTag: Function;

  render(shadowRoot: ShadowRoot) {
    // crear elementos desde ts directamente
    const styleEl = document.createElement("style");
    styleEl.textContent = styleSheet;

    shadowRoot.appendChild(styleEl);
  }
  connectedCallback() {
    if (!this.shadowRoot) return console.error("no existe shadow root");
    this.render(this.shadowRoot as ShadowRoot);

    const textTypeAttribute = this.getAttribute("text-type");
    const textTag = this.getTag(textTypeAttribute as string);
    const textEl = document.createElement(textTag);
    textEl.classList.add(textTypeAttribute);
    textEl.textContent = this.textContent;

    this.shadowRoot.appendChild(textEl);
  }
}

export function initTextCustomElement() {
  customElements.define("text-custom-element", TextComponent);
}
