import { PlusCircle } from 'lucide-react';
import { Button } from './Button';

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export const EmptyState = ({ title, description, actionLabel, onAction }: EmptyStateProps) => (
  <div className="rounded-2xl border border-dashed border-app-line bg-white/[0.02] p-8 text-center">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-app-line bg-white/[0.04] text-app-muted">
      <PlusCircle size={22} />
    </div>
    <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
    {description ? <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-app-muted">{description}</p> : null}
    {actionLabel && onAction ? <Button className="mt-5" variant="primary" onClick={onAction}>{actionLabel}</Button> : null}
  </div>
);
