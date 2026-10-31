import { Home } from "lucide-react";
import { formatToday, greeting } from "../utils/date";

export default function Header() {
  return (
    <header className="page-header">
      <div>
        <h1>{greeting()}</h1>
        <p className="muted">{formatToday()}</p>
      </div>
      <div className="brand">
        <Home size={20} strokeWidth={1.75} />
        <span>Homeboard</span>
      </div>
    </header>
  );
}
