import styleSheet from "./index.css?raw";

export class TaskItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  render(text: string, isCompleted: boolean) {
    const style = document.createElement("style");
    style.textContent = styleSheet;

    const taskItemRootEl = document.createElement("div");
    taskItemRootEl.classList.add("root");

    const textEl = document.createElement("text-custom-element");
    textEl.textContent = text;
    textEl.classList.add("text");
    textEl.setAttribute("text-type", "body");

    const checkButtonEl = document.createElement("button");
    checkButtonEl.classList.add("check-button");
    const checkIconEl = document.createElement("img");
    checkIconEl.classList.add("check-icon");
    checkIconEl.src = "/src/components/task-item/check_icon.svg";
    checkButtonEl.appendChild(checkIconEl);

    const deleteIconEl = document.createElement("img");
    deleteIconEl.classList.add("delete-icon");
    deleteIconEl.src = "/src/components/task-item/delete_icon.svg";

    if (isCompleted) {
      taskItemRootEl.classList.add("completed");
    }

    this.shadowRoot!.appendChild(style);
    taskItemRootEl.appendChild(textEl);
    taskItemRootEl.appendChild(checkButtonEl);
    taskItemRootEl.appendChild(deleteIconEl);
    this.shadowRoot!.appendChild(taskItemRootEl);
  }
}

export function initTaskItem() {
  customElements.define("task-item", TaskItem);
}
