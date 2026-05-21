import type { Budget, BudgetStatusKey, Expense, FirstDayOfWeek, SortKey, TransactionFiltersState } from '../types';
import { clamp, normalizeText } from './formatters';
import {
  addRecurringInterval,
  daysBetweenInclusive,
  daysRemainingInclusive,
  getCurrentMonthRange,
  getCurrentWeekRange,
  getPreviousRange,
  isDateInRange,
  parseDate,
  toInputDate,
  type DateRange,
} from './dateUtils';

export const sumExpenses = (expenses: Expense[]): number =>
  expenses.reduce((total, expense) => total + expense.amount, 0);

export const expandRecurringExpenses = (expenses: Expense[], range: DateRange): Expense[] => {
  const expanded: Expense[] = [];
  const hardLimit = 260;

  expenses.forEach((expense) => {
    const recurrence = expense.recurrence ?? 'none';
    if (recurrence === 'none' || expense.isGenerated) {
      if (isDateInRange(expense.date, range)) expanded.push(expense);
      return;
    }

    let occurrenceDate = parseDate(expense.date);
    let guard = 0;

    while (occurrenceDate <= range.end && guard < hardLimit) {
      if (occurrenceDate >= range.start && occurrenceDate <= range.end) {
        const date = toInputDate(occurrenceDate);
        expanded.push({
          ...expense,
          id: expense.date === date ? expense.id : `${expense.id}:${date}`,
          date,
          parentExpenseId: expense.id,
          isGenerated: expense.date !== date,
        });
      }

      occurrenceDate = addRecurringInterval(occurrenceDate, recurrence);
      guard += 1;
    }
  });

  return sortExpenses(expanded, 'newest');
};

export const getExpensesInRange = (expenses: Expense[], range: DateRange): Expense[] =>
  expandRecurringExpenses(expenses, range);

export const getVisibleTransactions = (expenses: Expense[], range?: DateRange): Expense[] => {
  if (range) return expandRecurringExpenses(expenses, range);
  const monthRange = getCurrentMonthRange(undefined);
  const previous = getPreviousRange(monthRange);
  return expandRecurringExpenses(expenses, { start: previous.start, end: monthRange.end });
};

export const calculateTotalSpentThisWeek = (
  expenses: Expense[],
  firstDayOfWeek: FirstDayOfWeek,
  referenceDate: Date = new Date(),
): number => sumExpenses(getExpensesInRange(expenses, getCurrentWeekRange(firstDayOfWeek, referenceDate)));

export const calculateTotalSpentThisMonth = (
  expenses: Expense[],
  budget: Budget,
  referenceDate: Date = new Date(),
): number => sumExpenses(getExpensesInRange(expenses, getCurrentMonthRange(budget.monthlyStartDate, referenceDate)));

export const calculateWeeklyRemaining = (weeklyBudget: number, weeklySpent: number): number => weeklyBudget - weeklySpent;

export const calculateMonthlyRemaining = (monthlyBudget: number, monthlySpent: number): number => monthlyBudget - monthlySpent;

export const calculateBudgetPercentage = (spent: number, budget: number): number => {
  if (budget <= 0) return 0;
  return (spent / budget) * 100;
};

export const calculateDailySafeToSpend = (monthlyRemaining: number, monthEnd: Date): number => {
  const daysLeft = daysRemainingInclusive(monthEnd);
  return Math.max(0, monthlyRemaining / daysLeft);
};

export const detectBudgetStatus = (percentage: number): BudgetStatusKey => {
  if (percentage >= 100) return 'overBudget';
  if (percentage >= 90) return 'closeToLimit';
  if (percentage >= 70) return 'watch';
  return 'onTrack';
};

export const getStatusColorClass = (status: BudgetStatusKey): string => {
  const map: Record<BudgetStatusKey, string> = {
    onTrack: 'text-app-success bg-app-success/10 border-app-success/20',
    watch: 'text-app-warning bg-app-warning/10 border-app-warning/20',
    closeToLimit: 'text-app-orange bg-app-orange/10 border-app-orange/20',
    overBudget: 'text-app-danger bg-app-danger/10 border-app-danger/20',
  };
  return map[status];
};

export const groupExpensesByDate = (expenses: Expense[]): Record<string, Expense[]> => {
  return expenses.reduce<Record<string, Expense[]>>((groups, expense) => {
    groups[expense.date] = groups[expense.date] ? [...groups[expense.date], expense] : [expense];
    return groups;
  }, {});
};

export const groupExpensesByCategory = (expenses: Expense[]): { category: string; total: number; count: number }[] => {
  const groups = expenses.reduce<Record<string, { category: string; total: number; count: number }>>((acc, expense) => {
    const existing = acc[expense.category] ?? { category: expense.category, total: 0, count: 0 };
    acc[expense.category] = {
      ...existing,
      total: existing.total + expense.amount,
      count: existing.count + 1,
    };
    return acc;
  }, {});

  return Object.values(groups).sort((a, b) => b.total - a.total);
};

export const sortExpenses = (expenses: Expense[], sort: SortKey): Expense[] => {
  const copy = [...expenses];
  return copy.sort((a, b) => {
    if (sort === 'highest') return b.amount - a.amount;
    if (sort === 'lowest') return a.amount - b.amount;
    const diff = parseDate(b.date).getTime() - parseDate(a.date).getTime();
    if (diff !== 0) return sort === 'newest' ? diff : -diff;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
};

export const filterAndSortTransactions = (expenses: Expense[], filters: TransactionFiltersState): Expense[] => {
  const search = normalizeText(filters.search);

  const filtered = expenses.filter((expense) => {
    const values = [expense.title, expense.category, expense.notes ?? '', expense.paymentMethod, expense.place ?? '']
      .join(' ')
      .toLowerCase();
    const matchesSearch = !search || values.includes(search);
    const matchesCategory = filters.category === 'all' || expense.category === filters.category;
    const matchesPayment = filters.paymentMethod === 'all' || expense.paymentMethod === filters.paymentMethod;
    const date = parseDate(expense.date);
    const matchesFrom = !filters.fromDate || date >= parseDate(filters.fromDate);
    const matchesTo = !filters.toDate || date <= parseDate(filters.toDate);
    return matchesSearch && matchesCategory && matchesPayment && matchesFrom && matchesTo;
  });

  return sortExpenses(filtered, filters.sort);
};

export const getBudgetSummary = (expenses: Expense[], budget: Budget, firstDayOfWeek: FirstDayOfWeek) => {
  const weekRange = getCurrentWeekRange(firstDayOfWeek);
  const monthRange = getCurrentMonthRange(budget.monthlyStartDate);
  const weeklyExpenses = getExpensesInRange(expenses, weekRange);
  const monthlyExpenses = getExpensesInRange(expenses, monthRange);
  const weeklySpent = sumExpenses(weeklyExpenses);
  const monthlySpent = sumExpenses(monthlyExpenses);
  const weeklyRemaining = calculateWeeklyRemaining(budget.weeklyAmount, weeklySpent);
  const monthlyRemaining = calculateMonthlyRemaining(budget.monthlyAmount, monthlySpent);
  const weeklyPercentage = calculateBudgetPercentage(weeklySpent, budget.weeklyAmount);
  const monthlyPercentage = calculateBudgetPercentage(monthlySpent, budget.monthlyAmount);

  return {
    weekRange,
    monthRange,
    weeklyExpenses,
    monthlyExpenses,
    weeklySpent,
    monthlySpent,
    weeklyRemaining,
    monthlyRemaining,
    weeklyPercentage,
    monthlyPercentage,
    weeklyStatus: detectBudgetStatus(weeklyPercentage),
    monthlyStatus: detectBudgetStatus(monthlyPercentage),
    safeToSpendToday: calculateDailySafeToSpend(monthlyRemaining, monthRange.end),
    clampedWeeklyPercentage: clamp(weeklyPercentage, 0, 100),
    clampedMonthlyPercentage: clamp(monthlyPercentage, 0, 100),
  };
};

export const getCloseSummary = (
  expenses: Expense[],
  budget: Budget,
  firstDayOfWeek: FirstDayOfWeek,
  period: 'weekly' | 'monthly',
) => {
  const currentRange = period === 'weekly' ? getCurrentWeekRange(firstDayOfWeek) : getCurrentMonthRange(budget.monthlyStartDate);
  const previousRange = getPreviousRange(currentRange);
  const currentExpenses = getExpensesInRange(expenses, currentRange);
  const previousExpenses = getExpensesInRange(expenses, previousRange);
  const spent = sumExpenses(currentExpenses);
  const previousSpent = sumExpenses(previousExpenses);
  const limit = period === 'weekly' ? budget.weeklyAmount : budget.monthlyAmount;
  const remaining = limit - spent;
  const category = groupExpensesByCategory(currentExpenses)[0];
  const largestExpense = currentExpenses.reduce<Expense | undefined>((largest, item) => {
    if (!largest) return item;
    return item.amount > largest.amount ? item : largest;
  }, undefined);
  const comparison = previousSpent > 0 ? ((spent - previousSpent) / previousSpent) * 100 : spent > 0 ? 100 : 0;
  const dailyAverage = spent / daysBetweenInclusive(currentRange.start, new Date() > currentRange.end ? currentRange.end : new Date());

  return {
    period,
    range: currentRange,
    spent,
    previousSpent,
    comparison,
    remaining,
    limit,
    percentage: calculateBudgetPercentage(spent, limit),
    status: detectBudgetStatus(calculateBudgetPercentage(spent, limit)),
    topCategory: category,
    largestExpense,
    transactionCount: currentExpenses.length,
    dailyAverage,
  };
};
