import styleSheet from "./index.css?raw";
import { InputComponent } from "../input";
import { state } from "../../state";

export function initForm() {
  class FormCustomElement extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }
    render(shadowRoot: ShadowRoot) {
      const style = document.createElement("style");
      style.textContent = styleSheet;

      const inputEl = document.createElement(
        "input-custom-element",
      ) as InputComponent;
      inputEl.setAttribute("label", "Nuevo pendiente");
      inputEl.setAttribute("input-placeholder", "Tu tarea");
      inputEl.setAttribute("input-id", "task-input");
      inputEl.classList.add("main-input");

      const buttonEl = document.createElement("button-custom-element");
      buttonEl.textContent = "Agregar";
      buttonEl.classList.add("submit-button");
      buttonEl.addEventListener("click", () => {
        const inputValue = inputEl.getInputValue();
        const lastState = state.getState();
        state.setState({
          ...lastState,
          tasks: [
            ...lastState.tasks,
            {
              name: inputEl.getInputValue(),
              isCompleted: false,
              id: lastState.usableId,
              isDeleted: false,
            },
          ],
        });
      });

      shadowRoot.appendChild(style);
      shadowRoot.appendChild(inputEl);
      shadowRoot.appendChild(buttonEl);
    }
    connectedCallback() {
      if (!this.shadowRoot) return console.log("ERR");

      this.render(this.shadowRoot);
    }
  }
  customElements.define("form-custom-element", FormCustomElement);
}
