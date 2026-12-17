export type Todo = {
  id: string;
  name: string;
  importance: number;
  /** ISO-Datum (yyyy-MM-dd) oder null, wenn die Aufgabe kein Fälligkeitsdatum hat. */
  dueDate: string | null;
};

export type NewTodo = Omit<Todo, "id">;

type TodosDto = {
  todos: Todo[];
};

/** Dringendstes zuerst: früheste Fälligkeit, bei gleichem Datum die höhere Wichtigkeit. */
function byUrgency(a: Todo, b: Todo): number {
  if (a.dueDate !== b.dueDate) {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate < b.dueDate ? -1 : 1;
  }
  return b.importance - a.importance;
}

export async function fetchTodos(signal?: AbortSignal): Promise<Todo[]> {
  const res = await fetch("/todo", { signal });
  if (!res.ok) throw new Error(`Aufgaben nicht verfügbar (${res.status})`);
  const dto: TodosDto = await res.json();
  return [...dto.todos].sort(byUrgency);
}

export async function createTodo(todo: NewTodo): Promise<Todo> {
  const res = await fetch("/todo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  if (!res.ok) throw new Error(`Aufgabe konnte nicht angelegt werden (${res.status})`);
  return res.json();
}

export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`/todo/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Aufgabe konnte nicht gelöscht werden (${res.status})`);
}
