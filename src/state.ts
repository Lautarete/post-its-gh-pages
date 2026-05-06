type Task = {
  name: string;
  isCompleted: boolean;
  id: number;
  isDeleted: boolean;
};

// function saveInLocalStorage() {

// }

export const state = {
  data: {
    // id disponible: se setea cuando se cambia el state desde este setState()
    usableId: 0,
    tasks: [] as Task[],
  },
  listeners: [
    function listernersWorking() {
      //   console.log("Listeners iteration");

      return;
    },
  ],
  getState() {
    return this.data;
  },
  setState(newState: { tasks: Task[] }) {
    // usableId no es lo mejor pero funciona, capas cambiar
    this.data = { tasks: newState.tasks, usableId: this.data.usableId + 1 };

    console.log(
      "local storage anterior: ",
      JSON.parse(localStorage.getItem("data")!),
    );
    localStorage.setItem("data", JSON.stringify(this.data));

    for (const callback of this.listeners) {
      callback();
    }
    console.log("state data: ", this.data);
    console.log("local storage: ", JSON.parse(localStorage.getItem("data")!));
  },
  subscribe(callback: () => {}) {
    this.listeners.push(callback);
  },
  initState() {
    // sincroniza this.data con el localStorage
    const localStorageItem = localStorage.getItem("data");
    if (localStorageItem != null && localStorageItem != "") {
      const localStorageData = JSON.parse(localStorageItem);

      this.setState(localStorageData);
    } else {
      this.clearLocalStorage();
    }
    // console.log(localStorageData);
  },
  clearLocalStorage() {
    localStorage.removeItem("data");
  },
};
