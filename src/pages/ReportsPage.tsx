import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useBudgetApp, useTranslation } from '../hooks/useBudgetApp';
import { eachDayInRange, formatShortDate, getCurrentWeekRange } from '../lib/dateUtils';
import { getBudgetSummary, getVisibleTransactions, groupExpensesByCategory, sumExpenses } from '../lib/budgetCalculations';
import { formatCurrency } from '../lib/currency';
import { ChartCard } from '../components/ui/ChartCard';
import { StatCard } from '../components/dashboard/StatCard';
import { CloseSummaryCard } from '../components/reports/CloseSummaryCard';

const chartColors = ['#5E6AD2', '#7DD3A8', '#EABF6A', '#F59E72', '#A1A1AA', '#C4B5FD', '#93C5FD'];

export const ReportsPage = () => {
  const { expenses, budget, settings } = useBudgetApp();
  const { t } = useTranslation();
  const money = (amount: number) => formatCurrency(amount, settings.currency, settings.language);

  const summary = useMemo(
    () => getBudgetSummary(expenses, budget, settings.firstDayOfWeek),
    [budget, expenses, settings.firstDayOfWeek],
  );
  const visibleTransactions = useMemo(() => getVisibleTransactions(expenses), [expenses]);

  const categoryData = useMemo(
    () => groupExpensesByCategory(summary.monthlyExpenses).map((item) => ({ ...item, name: t(`categories.${item.category}`) })),
    [summary.monthlyExpenses, t],
  );

  const weekRange = useMemo(() => getCurrentWeekRange(settings.firstDayOfWeek), [settings.firstDayOfWeek]);

  const dailyData = useMemo(
    () =>
      eachDayInRange(weekRange).map((day) => ({
        date: formatShortDate(day, settings.language),
        total: sumExpenses(visibleTransactions.filter((expense) => expense.date === day)),
      })),
    [visibleTransactions, settings.language, weekRange],
  );

  const weeklyData = dailyData;
  const largestExpense = summary.monthlyExpenses.reduce((max, expense) => (expense.amount > max.amount ? expense : max), summary.monthlyExpenses[0] ?? { amount: 0, title: t('reports.noData') });
  const averageDaily = summary.monthlyExpenses.length ? summary.monthlySpent / Math.max(1, new Date().getDate()) : 0;

  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-white">{t('reports.title')}</h2>
        <p className="mt-2 text-sm leading-6 text-app-muted">{t('reports.subtitle')}</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('reports.averageDailySpending')} value={money(averageDaily)} />
        <StatCard label={t('reports.largestExpense')} value={largestExpense ? money(largestExpense.amount) : money(0)} hint={largestExpense?.title} />
        <StatCard label={t('reports.transactionCount')} value={String(summary.monthlyExpenses.length)} />
        <StatCard label={t('reports.monthlyRemaining')} value={money(summary.monthlyRemaining)} tone={summary.monthlyRemaining < 0 ? 'danger' : 'success'} />
        <StatCard label={t('reports.weeklyRemaining')} value={money(summary.weeklyRemaining)} tone={summary.weeklyRemaining < 0 ? 'danger' : 'success'} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <CloseSummaryCard expenses={expenses} budget={budget} firstDayOfWeek={settings.firstDayOfWeek} period="weekly" />
        <CloseSummaryCard expenses={expenses} budget={budget} firstDayOfWeek={settings.firstDayOfWeek} period="monthly" />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <ChartCard title={t('reports.spendingByCategory')}>
          <div className="h-72">
            {categoryData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="total" nameKey="name" outerRadius={92} innerRadius={54} paddingAngle={3}>
                    {categoryData.map((entry, index) => (
                      <Cell key={entry.category} fill={chartColors[index % chartColors.length]} />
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
        </ChartCard>

        <ChartCard title={t('reports.weeklySpending')}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="date" stroke="#71717A" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis stroke="#71717A" tickLine={false} axisLine={false} fontSize={12} width={42} />
                <Tooltip
                  contentStyle={{ background: '#17171A', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 10, color: '#fff' }}
                  formatter={(value) => money(Number(value))}
                />
                <Bar dataKey="total" radius={[8, 8, 0, 0]} fill="#5E6AD2" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title={t('reports.dailySpendingTrend')}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyData} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="date" stroke="#71717A" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis stroke="#71717A" tickLine={false} axisLine={false} fontSize={12} width={42} />
                <Tooltip
                  contentStyle={{ background: '#17171A', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 10, color: '#fff' }}
                  formatter={(value) => money(Number(value))}
                />
                <Line type="monotone" dataKey="total" stroke="#5E6AD2" strokeWidth={3} dot={{ r: 4, fill: '#5E6AD2' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title={t('reports.topCategories')}>
          <div className="space-y-3">
            {categoryData.slice(0, 6).map((item, index) => (
              <div key={item.category} className="rounded-xl border border-app-line bg-white/[0.025] p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
                    <span className="truncate text-sm font-medium text-white">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">{money(item.total)}</span>
                </div>
                <p className="mt-1 text-xs text-app-muted">{item.count} {t('reports.transactionCount')}</p>
              </div>
            ))}
            {!categoryData.length ? <div className="py-16 text-center text-sm text-app-muted">{t('reports.noData')}</div> : null}
          </div>
        </ChartCard>
      </section>
    </div>
  );
};
