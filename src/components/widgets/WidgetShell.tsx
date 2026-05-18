import type { ReactNode } from "react";

interface WidgetShellProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export const WidgetShell = ({ title, children, action }: WidgetShellProps) => {
  return (
    <section className="widget-shell" aria-label={title}>
      <header className="widget-header">
        <h2>{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
};
