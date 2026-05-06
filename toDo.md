# Varios

- un metodo para el input para que devuelva el value
- Logica statefull para el form y para TaskList
- ~~Solucionar bug del state de duplicar tasks~~
- Añadir local storage:
  - setState() añade la data al localStorage usando otra funcion
  - cuando arranca la pagina, index.ts usa un metodo del state para sincronizar la data del localStorage con la data del state.
- BUG: el boton delete elimina aunque tenga display: none

# Estructura

## components

- Un FormCustomElement setea el state
- Un TaskItem es llamado y renderizado por TaskList
- Un TaskList esta subscrito al state y renderiza dentro de si mismo en un TaskItem con la data obtenida del state

## pages

- una sola, index
