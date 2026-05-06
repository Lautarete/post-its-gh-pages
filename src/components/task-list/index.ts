import styleSheet from "./index.css?raw";
import { TaskItem } from "../task-item";
import { state } from "../../state";

export function initTaskList() {
  class TaskList extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }
    render(shadowRoot: ShadowRoot) {
      const style = document.createElement("style");
      style.textContent = styleSheet;
      shadowRoot.appendChild(style);

      //    logica para renderizar task aquidentro
      state.subscribe(() => {
        const lastState = state.getState();
        this.shadowRoot?.replaceChildren();
        // se itera 2 veces porque la primera vez renderiza las que no estan completadas, creo que es mas barato o mas eficiente hacerlo aca que ordenar las tasks en el state cada vez que se cambian
        lastState.tasks.forEach((task, i) => {
          if (task.isDeleted == false) {
            if (task.isCompleted == false) {
              const taskItemEl = document.createElement(
                "task-item",
              ) as TaskItem;
              taskItemEl.render(task.name, task.isCompleted);

              shadowRoot.appendChild(taskItemEl);
              //  no deberia haber problema hacer un setState() aca
              const buttonEl =
                taskItemEl.shadowRoot!.querySelector(".check-button");
              buttonEl?.addEventListener("click", () => {
                lastState.tasks[i].isCompleted =
                  !lastState.tasks[i].isCompleted;

                state.setState({ ...lastState });
                console.log("se clicko la task");
              });
              const deleteEl =
                taskItemEl.shadowRoot!.querySelector(".delete-icon");
              deleteEl?.addEventListener("click", () => {
                if (task.isCompleted) {
                }
                lastState.tasks[i].isDeleted = !lastState.tasks[i].isDeleted;

                state.setState({ ...lastState });
                console.log("se borro la task");
              });
            }
          }
        });
        lastState.tasks.forEach((task, i) => {
          if (task.isDeleted == false) {
            if (task.isCompleted == true) {
              const taskItemEl = document.createElement(
                "task-item",
              ) as TaskItem;
              taskItemEl.render(task.name, task.isCompleted);

              shadowRoot.appendChild(taskItemEl);
              //  no deberia haber problema hacer un setState() aca
              const buttonEl =
                taskItemEl.shadowRoot!.querySelector(".check-button");
              buttonEl?.addEventListener("click", () => {
                lastState.tasks[i].isCompleted =
                  !lastState.tasks[i].isCompleted;

                state.setState({ ...lastState });
                console.log("se clicko la task");
              });
              const deleteEl =
                taskItemEl.shadowRoot!.querySelector(".delete-icon");
              deleteEl?.addEventListener("click", () => {
                lastState.tasks[i].isDeleted = !lastState.tasks[i].isDeleted;

                state.setState({ ...lastState });
                console.log("se borro la task");
              });
            }
          }
        });

        return true;
      });
    }
    connectedCallback() {
      if (!this.shadowRoot) return console.log("ERR");

      this.render(this.shadowRoot);
    }
  }
  customElements.define("task-list", TaskList);
}
