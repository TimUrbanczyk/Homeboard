import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  icon: LucideIcon;
  span?: 1 | 2;
  className?: string;
  children: ReactNode;
};

export default function Card({ title, icon: Icon, span = 1, className = "", children }: Props) {
  return (
    <section className={`card span-${span} ${className}`.trim()}>
      <header className="card-header">
        <Icon size={16} strokeWidth={1.75} />
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}
