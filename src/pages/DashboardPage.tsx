import { useMemo } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Calendar, Landmark, PiggyBank, ReceiptText, ShieldCheck, TrendingUp, WalletCards } from 'lucide-react';
import { useBudgetApp, useTranslation } from '../hooks/useBudgetApp';
import { getBudgetSummary, getVisibleTransactions, groupExpensesByCategory, sortExpenses } from '../lib/budgetCalculations';
import { formatCurrency } from '../lib/currency';
import { formatPercentage } from '../lib/formatters';
import { formatDate } from '../lib/dateUtils';
import { StatCard } from '../components/dashboard/StatCard';
import { BudgetProgress } from '../components/budgets/BudgetProgress';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { CloseSummaryCard } from '../components/reports/CloseSummaryCard';

const chartColors = ['#5E6AD2', '#7DD3A8', '#EABF6A', '#F59E72', '#A1A1AA', '#C4B5FD'];

export const DashboardPage = () => {
  const { expenses, budget, settings, categories } = useBudgetApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { openQuickAdd } = useOutletContext<{ openQuickAdd: () => void }>();

  const summary = useMemo(
    () => getBudgetSummary(expenses, budget, settings.firstDayOfWeek),
    [budget, expenses, settings.firstDayOfWeek],
  );

  const categoryGroups = useMemo(() => groupExpensesByCategory(summary.monthlyExpenses), [summary.monthlyExpenses]);
  const biggest = categoryGroups[0];
  const visibleTransactions = useMemo(() => getVisibleTransactions(expenses), [expenses]);
  const recent = useMemo(() => sortExpenses(visibleTransactions, 'newest').slice(0, 5), [visibleTransactions]);

  const chartData = categoryGroups.slice(0, 6).map((item) => ({
    name: t(`categories.${item.category}`),
    value: item.total,
  }));

  const insight = useMemo(() => {
    if (!expenses.length) return t('insights.noExpenses');
    if (summary.weeklyRemaining < 0) {
      return t('insights.overWeekly', {
        amount: formatCurrency(Math.abs(summary.weeklyRemaining), settings.currency, settings.language),
      });
    }
    if (biggest) return t('insights.biggestCategory', { category: t(`categories.${biggest.category}`) });
    if (summary.monthlyPercentage > 0) return t('insights.monthlyUsed', { percent: formatPercentage(summary.monthlyPercentage) });
    return t('insights.onTrackWeek');
  }, [biggest, expenses.length, settings.currency, settings.language, summary.monthlyPercentage, summary.weeklyRemaining, t]);

  const money = (amount: number) => formatCurrency(amount, settings.currency, settings.language);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-2xl border border-app-line bg-app-panel p-5 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{t('dashboard.title')}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-app-muted">{t('dashboard.subtitle')}</p>
        </div>
        <Button variant="primary" onClick={openQuickAdd}>{t('dashboard.quickAdd')}</Button>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('dashboard.monthlyBudget')} value={money(budget.monthlyAmount)} icon={<Landmark size={18} />} />
        <StatCard label={t('dashboard.monthlySpent')} value={money(summary.monthlySpent)} icon={<ReceiptText size={18} />} />
        <StatCard label={t('dashboard.monthlyRemaining')} value={money(summary.monthlyRemaining)} tone={summary.monthlyRemaining < 0 ? 'danger' : 'success'} icon={<PiggyBank size={18} />} />
        <StatCard label={t('dashboard.weeklyBudget')} value={money(budget.weeklyAmount)} icon={<Calendar size={18} />} />
        <StatCard label={t('dashboard.weeklySpent')} value={money(summary.weeklySpent)} icon={<WalletCards size={18} />} />
        <StatCard label={t('dashboard.weeklyRemaining')} value={money(summary.weeklyRemaining)} tone={summary.weeklyRemaining < 0 ? 'danger' : 'success'} icon={<ShieldCheck size={18} />} />
        <StatCard label={t('dashboard.safeToSpendToday')} value={money(summary.safeToSpendToday)} hint={t('insights.safeDaily', { amount: money(summary.safeToSpendToday) })} tone="success" />
        <StatCard label={t('dashboard.biggestSpendingCategory')} value={biggest ? t(`categories.${biggest.category}`) : t('dashboard.noCategory')} hint={biggest ? money(biggest.total) : undefined} icon={<TrendingUp size={18} />} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <BudgetProgress label={t('dashboard.monthlyProgress')} percentage={summary.monthlyPercentage} />
        <BudgetProgress label={t('dashboard.weeklyProgress')} percentage={summary.weeklyPercentage} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <CloseSummaryCard expenses={expenses} budget={budget} firstDayOfWeek={settings.firstDayOfWeek} period="weekly" />
        <CloseSummaryCard expenses={expenses} budget={budget} firstDayOfWeek={settings.firstDayOfWeek} period="monthly" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-white">{t('dashboard.recentTransactions')}</h2>
            <Button size="sm" variant="ghost" onClick={() => navigate('/transactions')}>{t('nav.transactions')}</Button>
          </div>
          {recent.length ? (
            <div className="space-y-3">
              {recent.map((expense) => {
                const category = categories.find((item) => item.id === expense.category);
                return (
                  <div key={expense.id} className="flex items-center justify-between gap-4 rounded-xl border border-app-line bg-white/[0.025] p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{expense.title}</p>
                      <p className="mt-1 text-xs text-app-muted">
                        <span className="me-2 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: category?.color ?? '#A1A1AA' }} />
                        {t(`categories.${expense.category}`)} · {formatDate(expense.date, settings.language)}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-white">{money(expense.amount)}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState title={t('transactions.empty')} actionLabel={t('expense.addExpense')} onAction={openQuickAdd} />
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
            <h2 className="text-base font-semibold text-white">{t('dashboard.spendingByCategory')}</h2>
            <div className="mt-4 h-64">
              {chartData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={90} innerRadius={58} paddingAngle={3}>
                      {chartData.map((entry, index) => (
                        <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#17171A', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 10, color: '#fff' }}
                      formatter={(value) => money(Number(value))}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-app-muted">{t('reports.noData')}</div>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
            <p className="text-xs uppercase tracking-[0.18em] text-app-faint">{t('dashboard.insight')}</p>
            <p className="mt-3 text-lg font-medium leading-7 text-white">{insight}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
