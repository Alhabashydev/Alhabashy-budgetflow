import { useMemo, useState, type FormEvent } from 'react';
import type { Budget } from '../types';
import { useBudgetApp, useTranslation } from '../hooks/useBudgetApp';
import { getBudgetSummary } from '../lib/budgetCalculations';
import { formatCurrency } from '../lib/currency';
import { formatDate } from '../lib/dateUtils';
import { BudgetProgress } from '../components/budgets/BudgetProgress';
import { Button } from '../components/ui/Button';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';

export const BudgetsPage = () => {
  const { budget, expenses, settings, updateBudget, resetBudget } = useBudgetApp();
  const { t } = useTranslation();
  const [form, setForm] = useState<Budget>(budget);
  const [resetType, setResetType] = useState<'monthly' | 'weekly' | null>(null);

  const summary = useMemo(
    () => getBudgetSummary(expenses, budget, settings.firstDayOfWeek),
    [budget, expenses, settings.firstDayOfWeek],
  );

  const money = (amount: number) => formatCurrency(amount, settings.currency, settings.language);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    updateBudget({
      ...form,
      monthlyAmount: Number(form.monthlyAmount) || 0,
      weeklyAmount: Number(form.weeklyAmount) || 0,
    });
  };

  const handleReset = () => {
    if (!resetType) return;
    resetBudget(resetType);
    setForm((current) => ({
      ...current,
      ...(resetType === 'monthly' ? { monthlyAmount: 0, notes: '' } : { weeklyAmount: 0, notes: '' }),
    }));
    setResetType(null);
  };

  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-white">{t('budgets.title')}</h2>
        <p className="mt-2 text-sm leading-6 text-app-muted">{t('budgets.subtitle')}</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
          <h3 className="text-base font-semibold text-white">{t('budgets.monthlyBudget')}</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-app-faint">{t('common.budget')}</p>
              <p className="mt-1 font-semibold text-white">{money(budget.monthlyAmount)}</p>
            </div>
            <div>
              <p className="text-xs text-app-faint">{t('common.spent')}</p>
              <p className="mt-1 font-semibold text-white">{money(summary.monthlySpent)}</p>
            </div>
            <div>
              <p className="text-xs text-app-faint">{t('common.remaining')}</p>
              <p className="mt-1 font-semibold text-white">{money(summary.monthlyRemaining)}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-app-muted">
            {t('common.period')}: {formatDate(summary.monthRange.start, settings.language)} — {formatDate(summary.monthRange.end, settings.language)}
          </p>
        </div>

        <div className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
          <h3 className="text-base font-semibold text-white">{t('budgets.weeklyBudget')}</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-app-faint">{t('common.budget')}</p>
              <p className="mt-1 font-semibold text-white">{money(budget.weeklyAmount)}</p>
            </div>
            <div>
              <p className="text-xs text-app-faint">{t('common.spent')}</p>
              <p className="mt-1 font-semibold text-white">{money(summary.weeklySpent)}</p>
            </div>
            <div>
              <p className="text-xs text-app-faint">{t('common.remaining')}</p>
              <p className="mt-1 font-semibold text-white">{money(summary.weeklyRemaining)}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-app-muted">
            {t('common.period')}: {formatDate(summary.weekRange.start, settings.language)} — {formatDate(summary.weekRange.end, settings.language)}
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <BudgetProgress label={t('dashboard.monthlyProgress')} percentage={summary.monthlyPercentage} />
        <BudgetProgress label={t('dashboard.weeklyProgress')} percentage={summary.weeklyPercentage} />
      </section>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label={t('budgets.budgetAmount') + ' — ' + t('budgets.monthlyBudget')}
            type="number"
            min="0"
            step="0.01"
            value={form.monthlyAmount || ''}
            onChange={(event) => setForm((current) => ({ ...current, monthlyAmount: Number(event.target.value) }))}
          />
          <Input
            label={t('budgets.startDate') + ' — ' + t('budgets.monthlyBudget')}
            type="date"
            value={form.monthlyStartDate}
            onChange={(event) => setForm((current) => ({ ...current, monthlyStartDate: event.target.value }))}
          />
          <Input
            label={t('budgets.budgetAmount') + ' — ' + t('budgets.weeklyBudget')}
            type="number"
            min="0"
            step="0.01"
            value={form.weeklyAmount || ''}
            onChange={(event) => setForm((current) => ({ ...current, weeklyAmount: Number(event.target.value) }))}
          />
          <Input
            label={t('budgets.startDate') + ' — ' + t('budgets.weeklyBudget')}
            type="date"
            value={form.weeklyStartDate}
            onChange={(event) => setForm((current) => ({ ...current, weeklyStartDate: event.target.value }))}
          />
          <div className="md:col-span-2">
            <Textarea
              label={t('budgets.optionalNotes')}
              value={form.notes ?? ''}
              onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
            />
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="danger" onClick={() => setResetType('monthly')}>{t('budgets.resetMonthly')}</Button>
            <Button variant="danger" onClick={() => setResetType('weekly')}>{t('budgets.resetWeekly')}</Button>
          </div>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>

      <ConfirmModal
        open={Boolean(resetType)}
        title={t('budgets.resetTitle')}
        message={t('budgets.resetMessage')}
        confirmLabel={t('common.reset')}
        onConfirm={handleReset}
        onCancel={() => setResetType(null)}
      />
    </div>
  );
};
