import { Gamepad2 } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-70 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 px-6 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-elevated text-muted">
        <Gamepad2 size={24} />
      </div>

      <h3 className="font-heading font-semibold text-foreground">{title}</h3>

      <p className="mt-2 max-w-sm text-sm text-muted">{description}</p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
