import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Expense } from '../types';
import { useBudgetApp, useTranslation } from '../hooks/useBudgetApp';
import { filterAndSortTransactions, getVisibleTransactions, groupExpensesByDate } from '../lib/budgetCalculations';
import { formatDate } from '../lib/dateUtils';
import { AddExpenseForm } from '../components/expenses/AddExpenseForm';
import { ExpenseCard } from '../components/expenses/ExpenseCard';
import { ExpenseTable } from '../components/expenses/ExpenseTable';
import { TransactionDetailModal } from '../components/expenses/TransactionDetailModal';
import { TransactionFilters, defaultTransactionFilters } from '../components/expenses/TransactionFilters';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';

export const TransactionsPage = () => {
  const { expenses, settings, deleteExpense } = useBudgetApp();
  const { t } = useTranslation();
  const [filters, setFilters] = useState(defaultTransactionFilters);
  const [selected, setSelected] = useState<Expense | null>(null);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [deleting, setDeleting] = useState<Expense | null>(null);

  const visibleTransactions = useMemo(() => getVisibleTransactions(expenses), [expenses]);
  const filteredExpenses = useMemo(() => filterAndSortTransactions(visibleTransactions, filters), [visibleTransactions, filters]);
  const grouped = useMemo(() => groupExpensesByDate(filteredExpenses), [filteredExpenses]);
  const groupedEntries = Object.entries(grouped).sort(([a], [b]) => (filters.sort === 'oldest' ? a.localeCompare(b) : b.localeCompare(a)));

  const handleDelete = () => {
    if (!deleting) return;
    deleteExpense(deleting.id);
    setDeleting(null);
    setSelected(null);
  };

  const openEdit = (expense: Expense) => {
    setSelected(null);
    setEditing(expense);
  };

  const openDelete = (expense: Expense) => {
    setSelected(null);
    setDeleting(expense);
  };

  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-white">{t('transactions.title')}</h2>
        <p className="mt-2 text-sm leading-6 text-app-muted">{t('transactions.subtitle')}</p>
      </section>

      <TransactionFilters filters={filters} onChange={setFilters} />

      {!filteredExpenses.length ? (
        <EmptyState title={t('transactions.empty')} />
      ) : (
        <>
          <div className="hidden md:block">
            <ExpenseTable expenses={filteredExpenses} onView={setSelected} onEdit={openEdit} onDelete={openDelete} />
          </div>
          <div className="space-y-5 md:hidden">
            {groupedEntries.map(([date, items]) => (
              <section key={date} className="space-y-3">
                <h3 className="sticky top-[73px] z-10 rounded-full border border-app-line bg-app-bg/85 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-app-faint backdrop-blur">
                  {formatDate(date, settings.language)}
                </h3>
                {items.map((expense) => (
                  <ExpenseCard key={expense.id} expense={expense} onView={setSelected} onEdit={openEdit} onDelete={openDelete} />
                ))}
              </section>
            ))}
          </div>
        </>
      )}

      <TransactionDetailModal expense={selected} onClose={() => setSelected(null)} onEdit={openEdit} onDelete={openDelete} />

      <AnimatePresence>
        {editing ? (
          <motion.div
            className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mx-auto max-w-3xl py-8">
              <motion.div
                className="rounded-2xl border border-app-line bg-app-bg p-4 shadow-soft"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 16, opacity: 0 }}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-white">{t('expense.editExpense')}</h2>
                  <Button variant="ghost" size="sm" onClick={() => setEditing(null)} aria-label={t('common.close')}>
                    <X size={18} />
                  </Button>
                </div>
                <AddExpenseForm initialExpense={editing} onDone={() => setEditing(null)} />
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ConfirmModal
        open={Boolean(deleting)}
        title={t('expense.deleteTitle')}
        message={(deleting?.recurrence ?? 'none') !== 'none' ? t('expense.deleteRecurringMessage') : t('expense.deleteMessage')}
        confirmLabel={t('common.delete')}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
};
