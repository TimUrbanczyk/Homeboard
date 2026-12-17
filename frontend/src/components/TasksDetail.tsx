import { useState, type FormEvent } from "react";
import { ArrowLeft, ListChecks, Plus } from "lucide-react";
import { createTodo, deleteTodo, type Todo } from "../api/todos";
import { useAutoClose } from "../hooks/useAutoClose";
import { formatDueDate, isoDatePlusDays, todayIso } from "../utils/date";

export const IMPORTANCE_LABEL: Record<number, string> = {
  1: "Niedrig",
  2: "Mittel",
  3: "Hoch",
};

const GROUP_ORDER = ["Überfällig", "Heute", "Morgen", "Diese Woche", "Später", "Ohne Datum"] as const;
type GroupName = (typeof GROUP_ORDER)[number];

export default function TasksDetail({
  todos,
  onChanged,
  onClose,
}: {
  todos: Todo[];
  /** Nach jeder Änderung – der Aufrufer lädt die Liste neu. */
  onChanged: () => void;
  onClose: () => void;
}) {
  useAutoClose(onClose);

  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());
  const visibleTodos = todos.filter((todo) => !doneIds.has(todo.id));
  const gruppen = groupByDue(visibleTodos);

  async function handleComplete(id: string) {
    setDoneIds((prev) => new Set(prev).add(id));
    try {
      await deleteTodo(id);
      onChanged();
    } catch {
      setDoneIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  return (
    <div className="detail-backdrop" onClick={onClose}>
      <div
        className="detail-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Aufgaben – Übersicht"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="detail-header">
          <button type="button" className="detail-back" onClick={onClose}>
            <ArrowLeft size={16} strokeWidth={1.75} />
            Zurück
          </button>
          <div className="detail-title">
            <ListChecks size={16} strokeWidth={1.75} />
            <h2>Aufgaben</h2>
          </div>
          <p className="muted detail-stamp">
            {visibleTodos.length} offen
            {gruppen.get("Überfällig")?.length
              ? ` · ${gruppen.get("Überfällig")!.length} überfällig`
              : ""}
          </p>
        </header>

        <TodoForm onCreated={onChanged} />

        <div className="detail-body">
          {visibleTodos.length === 0 && <p className="muted">Alles erledigt.</p>}

          {GROUP_ORDER.filter((name) => gruppen.has(name)).map((name) => (
            <section key={name} className="detail-group">
              <h3 className={name === "Überfällig" ? "group-overdue" : undefined}>
                {name}
                <span className="muted"> · {gruppen.get(name)!.length}</span>
              </h3>
              <ul className="todo-rows">
                {gruppen.get(name)!.map((todo) => (
                  <li key={todo.id} className={`importance-${todo.importance}`}>
                    <button
                      type="button"
                      className="ph check check-button"
                      aria-label={`"${todo.name}" als erledigt markieren`}
                      onClick={() => handleComplete(todo.id)}
                    />
                    <span className="todo-row-name">{todo.name}</span>
                    <span className="todo-row-meta">
                      {todo.dueDate && <span>{formatDueDate(todo.dueDate)}</span>}
                      <span className="TodoTaskImportance">
                        {IMPORTANCE_LABEL[todo.importance] ?? todo.importance}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function TodoForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [importance, setImportance] = useState(2);
  const [dueDate, setDueDate] = useState(todayIso());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || saving) return;

    setSaving(true);
    setError(undefined);
    try {
      await createTodo({ name: trimmed, importance, dueDate: dueDate || null });
      setName("");
      setImportance(2);
      setDueDate(todayIso());
      onCreated();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Neue Aufgabe …"
        aria-label="Name der Aufgabe"
        maxLength={120}
        autoFocus
      />

      <div className="todo-form-row">
        <div className="chips" role="group" aria-label="Wichtigkeit">
          {[1, 2, 3].map((value) => (
            <button
              key={value}
              type="button"
              className={`chip importance-${value} ${importance === value ? "chip-active" : ""}`}
              aria-pressed={importance === value}
              onClick={() => setImportance(value)}
            >
              {IMPORTANCE_LABEL[value]}
            </button>
          ))}
        </div>

        <div className="chips" role="group" aria-label="Fälligkeit">
          <button type="button" className="chip" onClick={() => setDueDate(todayIso())}>
            Heute
          </button>
          <button type="button" className="chip" onClick={() => setDueDate(isoDatePlusDays(1))}>
            Morgen
          </button>
          <input
            type="date"
            className="todo-date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Fällig am"
          />
        </div>

        <button type="submit" className="todo-submit" disabled={!name.trim() || saving}>
          <Plus size={16} strokeWidth={2} />
          {saving ? "Speichert …" : "Anlegen"}
        </button>
      </div>

      {error && <p className="muted" role="alert">{error}</p>}
    </form>
  );
}

/** Aufgaben nach Fälligkeit bündeln; die Reihenfolge innerhalb bleibt wie geliefert. */
function groupByDue(todos: Todo[]): Map<GroupName, Todo[]> {
  const today = todayIso();
  const tomorrow = isoDatePlusDays(1);
  const weekEnd = isoDatePlusDays(7);
  const gruppen = new Map<GroupName, Todo[]>();

  for (const todo of todos) {
    let name: GroupName;
    if (!todo.dueDate) name = "Ohne Datum";
    else if (todo.dueDate < today) name = "Überfällig";
    else if (todo.dueDate === today) name = "Heute";
    else if (todo.dueDate === tomorrow) name = "Morgen";
    else if (todo.dueDate <= weekEnd) name = "Diese Woche";
    else name = "Später";

    const bucket = gruppen.get(name);
    if (bucket) bucket.push(todo);
    else gruppen.set(name, [todo]);
  }
  return gruppen;
}
