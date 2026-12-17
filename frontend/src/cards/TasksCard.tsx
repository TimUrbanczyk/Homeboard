import { ListChecks } from "lucide-react";
import { useState } from "react";
import { deleteTodo, fetchTodos, type Todo } from "../api/todos";
import Card from "../components/Card";
import TasksDetail from "../components/TasksDetail";
import { useAsync } from "../hooks/useAsync";
import { formatDueDate, todayIso } from "../utils/date";

const REFRESH_MS = 60 * 1000;

/** So viele Aufgaben passen auf die Karte, der Rest steht in der Detailansicht. */
const PREVIEW_COUNT = 5;

export default function TasksCard() {
  const state = useAsync(fetchTodos, REFRESH_MS);
  const [detailOpen, setDetailOpen] = useState(false);

  const todos = state.status === "success" ? state.data : undefined;

  return (
    <>
      <Card
        title="Aufgaben"
        icon={ListChecks}
        onActivate={todos ? () => setDetailOpen(true) : undefined}
      >
        {state.status === "loading" && <p className="muted" role="status">Lade …</p>}
        {state.status === "error" && <p className="muted" role="alert">{state.error}</p>}
        {todos && <TodoList todos={todos} onChanged={state.reload} />}
      </Card>

      {detailOpen && todos && (
        <TasksDetail
          todos={todos}
          onChanged={state.reload}
          onClose={() => setDetailOpen(false)}
        />
      )}
    </>
  );
}

function TodoList({ todos, onChanged }: { todos: Todo[]; onChanged: () => void }) {
  // Optimistisch ausgeblendete Tasks, bis der nächste Fetch sie endgültig entfernt.
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());
  const visibleTodos = todos.filter((todo) => !doneIds.has(todo.id));

  async function handleComplete(id: string) {
    setDoneIds((prev) => new Set(prev).add(id));
    try {
      await deleteTodo(id);
      onChanged();
    } catch {
      // Löschen fehlgeschlagen -> Task wieder anzeigen.
      setDoneIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  if (visibleTodos.length === 0) {
    return (
      <>
        <p className="muted">Keine Aufgaben</p>
        <p className="briefing-stamp">Tippen zum Anlegen</p>
      </>
    );
  }

  const today = todayIso();
  const rest = visibleTodos.length - PREVIEW_COUNT;

  return (
    <>
      <ul className="list">
        {visibleTodos.slice(0, PREVIEW_COUNT).map((todo) => (
          <li key={todo.id}>
            <button
              type="button"
              className="ph check check-button"
              aria-label={`"${todo.name}" als erledigt markieren`}
              // Klick darf die Karte nicht gleichzeitig in die Detailansicht schicken.
              onClick={(e) => {
                e.stopPropagation();
                handleComplete(todo.id);
              }}
            />
            <div className={`TodoTaskContent importance-${todo.importance}`}>
              <h3>{todo.name}</h3>
              {todo.dueDate && (
                <span className={todo.dueDate < today ? "TodoTaskDue overdue" : "TodoTaskDue"}>
                  {formatDueDate(todo.dueDate)}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="briefing-stamp">
        {rest > 0 ? `+ ${rest} weitere · ` : ""}Tippen für Übersicht
      </p>
    </>
  );
}
