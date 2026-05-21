import { Pencil, Repeat2, Trash2 } from 'lucide-react';
import type { Expense } from '../../types';
import { formatCurrency } from '../../lib/currency';
import { formatDate } from '../../lib/dateUtils';
import { Button } from '../ui/Button';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

type ExpenseTableProps = {
  expenses: Expense[];
  onView?: (expense: Expense) => void;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
};

export const ExpenseTable = ({ expenses, onView, onEdit, onDelete }: ExpenseTableProps) => {
  const { settings, categories } = useBudgetApp();
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden rounded-2xl border border-app-line bg-app-panel shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-start text-sm">
          <thead className="border-b border-app-line text-xs uppercase tracking-[0.14em] text-app-faint">
            <tr>
              <th className="px-4 py-3 text-start">{t('transactions.tableTitle')}</th>
              <th className="px-4 py-3 text-start">{t('common.amount')}</th>
              <th className="px-4 py-3 text-start">{t('expense.category')}</th>
              <th className="px-4 py-3 text-start">{t('expense.paymentMethod')}</th>
              <th className="px-4 py-3 text-start">{t('expense.recurrence')}</th>
              <th className="px-4 py-3 text-start">{t('common.date')}</th>
              <th className="px-4 py-3 text-start">{t('transactions.notesPreview')}</th>
              <th className="px-4 py-3 text-end">{t('common.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-app-line">
            {expenses.map((expense) => {
              const category = categories.find((item) => item.id === expense.category);
              const isRecurring = (expense.recurrence ?? 'none') !== 'none';
              return (
                <tr key={expense.id} className="transition hover:bg-white/[0.025]">
                  <td className="px-4 py-3">
                    <button type="button" className="max-w-[220px] text-start" onClick={() => onView?.(expense)}>
                      <div className="truncate font-medium text-white">{expense.title}</div>
                      {expense.place ? <div className="mt-1 truncate text-xs text-app-faint">{expense.place}</div> : null}
                    </button>
                  </td>
                  <td className="px-4 py-3 font-semibold text-white">{formatCurrency(expense.amount, settings.currency, settings.language)}</td>
                  <td className="px-4 py-3 text-app-muted">
                    <span className="inline-flex items-center rounded-full border border-app-line px-2.5 py-1 text-xs">
                      <span className="me-2 h-2 w-2 rounded-full" style={{ backgroundColor: category?.color ?? '#A1A1AA' }} />
                      {t(`categories.${expense.category}`)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-app-muted">{t(`payment.${expense.paymentMethod}`)}</td>
                  <td className="px-4 py-3 text-app-muted">
                    {isRecurring ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-app-indigo/20 bg-app-indigoSoft px-2 py-1 text-xs text-app-indigo">
                        <Repeat2 size={12} />
                        {t(`recurrence.${expense.recurrence}`)}
                      </span>
                    ) : (
                      t('recurrence.none')
                    )}
                  </td>
                  <td className="px-4 py-3 text-app-muted">{formatDate(expense.date, settings.language)}</td>
                  <td className="max-w-[220px] truncate px-4 py-3 text-app-muted">{expense.notes || t('common.noNotes')}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="secondary" onClick={() => onEdit(expense)} aria-label={t('common.edit')}>
                        <Pencil size={15} />
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => onDelete(expense)} aria-label={t('common.delete')}>
                        <Trash2 size={15} />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
