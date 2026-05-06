import { initButtonCustomElement } from "./components/button";
import { initHeaderCustomElement } from "./components/header";
import { initInputCustomElement } from "./components/input";
import { initTextCustomElement } from "./components/text";
import { initForm } from "./components/form";
import { initTaskList } from "./components/task-list";
import { initTaskItem } from "./components/task-item";
import { state } from "./state";

function main() {
  // state.clearLocalStorage();
  initHeaderCustomElement();
  initTextCustomElement();
  initButtonCustomElement();
  initInputCustomElement();
  initForm();
  // taskItem tiene que definirse antes como elemento para que TaskList pueda acceder a sus metodos
  initTaskItem();
  initTaskList();
  state.initState();
  console.log("hi, i´m main function");
}

main();
