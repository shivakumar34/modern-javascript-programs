// todo-app.js: a complete to-do application (state, render, events)
const KEY = "todos-v1";
const state = {
  todos: JSON.parse(localStorage.getItem(KEY) ?? "[]"),
  filter: "all",
};
const $ = (sel) => document.querySelector(sel);
function save() {
  localStorage.setItem(KEY, JSON.stringify(state.todos));
}
function visible() {
  const { todos, filter } = state;
  if (filter === "open") return todos.filter((t) => !t.done);
  if (filter === "done") return todos.filter((t) => t.done);
  return todos;
}
function render() {                          // state -> DOM
  const items = visible().map((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    li.className = t.done ? "done" : "";
    const label = document.createElement("span");
    label.textContent = t.text;              // safe for user text
    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "x";
    li.append(label, del);
    return li;
  });
  $("#list").replaceChildren(...items);
  const open = state.todos.filter((t) => !t.done).length;
  $("#summary").textContent =
    `${open} open, ${state.todos.length - open} done`;
  for (const b of document.querySelectorAll("#filters button")) {
    b.classList.toggle("active", b.dataset.filter === state.filter);
  }
}
function update(change) {                    // every change goes here
  change();
  save();
  render();
}
$("#add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("#new-task").value.trim();
  if (!text) return;
  update(() => state.todos.push({ id: Date.now() + Math.random(),
                                  text, done: false }));
  $("#new-task").value = "";
});
$("#list").addEventListener("click", (e) => {      // delegation
  const li = e.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.matches(".delete")) {
    update(() => {
      state.todos = state.todos.filter((t) => t.id !== id);
    });
  } else {
    update(() => {
      const t = state.todos.find((x) => x.id === id);
      t.done = !t.done;
    });
  }
});
$("#filters").addEventListener("click", (e) => {
  const f = e.target.dataset.filter;
  if (f) update(() => { state.filter = f; });
});
render();
