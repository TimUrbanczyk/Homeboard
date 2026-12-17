import type { KeyboardEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  icon: LucideIcon;
  span?: 1 | 2;
  className?: string;
  /** Macht die ganze Karte anklickbar, z. B. für eine Detailansicht. */
  onActivate?: () => void;
  children: ReactNode;
};

export default function Card({
  title,
  icon: Icon,
  span = 1,
  className = "",
  onActivate,
  children,
}: Props) {
  const interactive = onActivate
    ? {
        role: "button" as const,
        tabIndex: 0,
        onClick: onActivate,
        onKeyDown: (e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onActivate();
          }
        },
      }
    : {};

  return (
    <section
      className={`card span-${span} ${onActivate ? "card-clickable" : ""} ${className}`.trim()}
      {...interactive}
    >
      <header className="card-header">
        <Icon size={16} strokeWidth={1.75} />
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}
