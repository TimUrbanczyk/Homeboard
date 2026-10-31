import { ListChecks } from "lucide-react";
import { fetchTodos, type Todo } from "../api/todos";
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
  if (todos.length === 0) return <p className="muted">Keine Aufgaben</p>;

  return (
    <ul className="list">
      {todos.map((todo, i) => (
        <li key={`${todo.name}-${i}`}>
          <div className="ph check" />
          <div className={`TodoTaskContent importance-${todo.importance}`}>
            <h3>{todo.name}</h3>
            <span className="TodoTaskImportance">{todo.importance}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
