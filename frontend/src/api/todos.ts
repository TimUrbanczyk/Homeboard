export type Todo = {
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
  console.log(dto);
  return [...dto.todos].sort((a, b) => b.importance - a.importance);
}
