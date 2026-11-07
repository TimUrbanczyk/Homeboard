import { ListChecks } from "lucide-react";
import { useState } from "react";
import { deleteTodo, fetchTodos, type Todo } from "../api/todos";
import Card from "../components/Card";
import { useAsync } from "../hooks/useAsync";

const REFRESH_MS = 60 * 1000;

export default function TasksCard() {
  const state = useAsync(fetchTodos, REFRESH_MS);

  return (
    <Card title="Aufgaben" icon={ListChecks}>
      {state.status === "loading" && <p className="muted">Lade …</p>}
      {state.status === "error" && <p className="muted">{state.error}</p>}
      {state.status === "success" && <TodoList todos={state.data} />}
    </Card>
  );
}

function TodoList({ todos }: { todos: Todo[] }) {
  // Optimistisch ausgeblendete Tasks, bis der nächste Fetch sie endgültig entfernt.
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());
  const visibleTodos = todos.filter((todo) => !doneIds.has(todo.id));

  async function handleComplete(id: string) {
    setDoneIds((prev) => new Set(prev).add(id));
    try {
      await deleteTodo(id);
    } catch {
      // Löschen fehlgeschlagen -> Task wieder anzeigen.
      setDoneIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  if (visibleTodos.length === 0) return <p className="muted">Keine Aufgaben</p>;

  return (
    <ul className="list">
      {visibleTodos.map((todo) => (
        <li key={todo.id}>
          <button
            type="button"
            className="ph check check-button"
            aria-label={`"${todo.name}" als erledigt markieren`}
            onClick={() => handleComplete(todo.id)}
          />
          <div className={`TodoTaskContent importance-${todo.importance}`}>
            <h3>{todo.name}</h3>
            <span className="TodoTaskImportance">{todo.importance}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
