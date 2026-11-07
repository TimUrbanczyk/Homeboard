export type Todo = {
  id: string;
  name: string;
  importance: number;
};

type TodosDto = {
  todos: Todo[];
};

export async function fetchTodos(signal?: AbortSignal): Promise<Todo[]> {
  const res = await fetch("/todo", { signal });
  if (!res.ok) throw new Error(`Aufgaben nicht verfügbar (${res.status})`);
  const dto: TodosDto = await res.json();
  return [...dto.todos].sort((a, b) => b.importance - a.importance);
}

export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`/todo/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Aufgabe konnte nicht gelöscht werden (${res.status})`);
}
