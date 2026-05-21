import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, CalendarCheck, ReceiptText, Trophy } from 'lucide-react';
import type { Budget, Expense, FirstDayOfWeek } from '../../types';
import { getCloseSummary, getStatusColorClass } from '../../lib/budgetCalculations';
import { formatCurrency } from '../../lib/currency';
import { formatDate } from '../../lib/dateUtils';
import { formatPercentage } from '../../lib/formatters';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

type CloseSummaryCardProps = {
  expenses: Expense[];
  budget: Budget;
  firstDayOfWeek: FirstDayOfWeek;
  period: 'weekly' | 'monthly';
};

export const CloseSummaryCard = ({ expenses, budget, firstDayOfWeek, period }: CloseSummaryCardProps) => {
  const { settings } = useBudgetApp();
  const { t } = useTranslation();
  const summary = getCloseSummary(expenses, budget, firstDayOfWeek, period);
  const money = (amount: number) => formatCurrency(amount, settings.currency, settings.language);
  const isUp = summary.comparison >= 0;

  return (
    <article className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-app-faint">{period === 'weekly' ? t('summary.weeklyClose') : t('summary.monthlyClose')}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{money(summary.spent)}</h3>
          <p className="mt-1 text-xs text-app-muted">
            {formatDate(summary.range.start, settings.language)} — {formatDate(summary.range.end, settings.language)}
          </p>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusColorClass(summary.status)}`}>{t(`status.${summary.status}`)}</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <MiniMetric icon={<CalendarCheck size={16} />} label={t('summary.remaining')} value={money(summary.remaining)} tone={summary.remaining < 0 ? 'danger' : 'success'} />
        <MiniMetric icon={<ReceiptText size={16} />} label={t('summary.transactions')} value={String(summary.transactionCount)} />
        <MiniMetric icon={isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />} label={t('summary.vsPrevious')} value={formatPercentage(Math.abs(summary.comparison))} tone={isUp ? 'warning' : 'success'} />
        <MiniMetric icon={<Trophy size={16} />} label={t('summary.averageDaily')} value={money(summary.dailyAverage)} />
      </div>

      <div className="mt-4 rounded-xl border border-app-line bg-white/[0.025] p-3">
        <p className="text-xs text-app-faint">{t('summary.topCategory')}</p>
        <p className="mt-1 text-sm font-medium text-white">
          {summary.topCategory ? `${t(`categories.${summary.topCategory.category}`)} · ${money(summary.topCategory.total)}` : t('reports.noData')}
        </p>
      </div>

      <div className="mt-3 rounded-xl border border-app-line bg-white/[0.025] p-3">
        <p className="text-xs text-app-faint">{t('summary.largestExpense')}</p>
        <p className="mt-1 text-sm font-medium text-white">
          {summary.largestExpense ? `${summary.largestExpense.title} · ${money(summary.largestExpense.amount)}` : t('reports.noData')}
        </p>
      </div>
    </article>
  );
};

type MiniMetricProps = {
  icon: ReactNode;
  label: string;
  value: string;
  tone?: 'success' | 'warning' | 'danger';
};

const toneClass: Record<NonNullable<MiniMetricProps['tone']>, string> = {
  success: 'text-app-success',
  warning: 'text-app-warning',
  danger: 'text-app-danger',
};

const MiniMetric = ({ icon, label, value, tone }: MiniMetricProps) => (
  <div className="rounded-xl border border-app-line bg-white/[0.025] p-3">
    <div className="flex items-center gap-2 text-app-faint">
      {icon}
      <span className="text-xs">{label}</span>
    </div>
    <p className={`mt-2 text-sm font-semibold ${tone ? toneClass[tone] : 'text-white'}`}>{value}</p>
  </div>
);
