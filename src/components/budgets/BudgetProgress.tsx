import { formatPercentage } from '../../lib/formatters';
import { detectBudgetStatus, getStatusColorClass } from '../../lib/budgetCalculations';
import { useTranslation } from '../../hooks/useBudgetApp';

type BudgetProgressProps = {
  label: string;
  percentage: number;
};

export const BudgetProgress = ({ label, percentage }: BudgetProgressProps) => {
  const { t } = useTranslation();
  const status = detectBudgetStatus(percentage);
  const width = `${Math.min(Math.max(percentage, 0), 100)}%`;

  return (
    <div className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-white">{label}</p>
          <p className="mt-1 text-xs text-app-muted">{formatPercentage(percentage)}</p>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusColorClass(status)}`}>
          {t(`status.${status}`)}
        </span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-white/[0.06]">
        <div className="h-2 rounded-full bg-app-indigo transition-all duration-500" style={{ width }} />
      </div>
    </div>
  );
};
