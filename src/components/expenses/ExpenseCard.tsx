import { Pencil, Repeat2, Trash2 } from 'lucide-react';
import type { Expense } from '../../types';
import { formatCurrency } from '../../lib/currency';
import { formatDate } from '../../lib/dateUtils';
import { Button } from '../ui/Button';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

type ExpenseCardProps = {
  expense: Expense;
  onView?: (expense: Expense) => void;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
};

export const ExpenseCard = ({ expense, onView, onEdit, onDelete }: ExpenseCardProps) => {
  const { settings, categories } = useBudgetApp();
  const { t } = useTranslation();
  const category = categories.find((item) => item.id === expense.category);
  const isRecurring = (expense.recurrence ?? 'none') !== 'none';

  return (
    <article className="rounded-[18px] border border-app-line bg-app-panel p-4 shadow-card transition active:scale-[0.99]">
      <button type="button" className="w-full text-start" onClick={() => onView?.(expense)}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-white">{expense.title}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-app-muted">
              <span className="rounded-full border border-app-line bg-white/[0.03] px-2 py-1">
                <span className="me-1 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: category?.color ?? '#A1A1AA' }} />
                {t(`categories.${expense.category}`)}
              </span>
              <span>{t(`payment.${expense.paymentMethod}`)}</span>
              <span>{formatDate(expense.date, settings.language)}</span>
              {isRecurring ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-app-indigo/20 bg-app-indigoSoft px-2 py-1 text-app-indigo">
                  <Repeat2 size={12} />
                  {t(`recurrence.${expense.recurrence}`)}
                </span>
              ) : null}
            </div>
            {expense.notes ? <p className="mt-3 line-clamp-2 text-sm text-app-muted">{expense.notes}</p> : null}
            {expense.place ? <p className="mt-1 text-xs text-app-faint">{expense.place}</p> : null}
          </div>
          <p className="shrink-0 text-lg font-semibold text-white">
            {formatCurrency(expense.amount, settings.currency, settings.language)}
          </p>
        </div>
      </button>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button size="sm" variant="secondary" onClick={() => onEdit(expense)}>
          <Pencil size={15} />
          {t('common.edit')}
        </Button>
        <Button size="sm" variant="danger" onClick={() => onDelete(expense)}>
          <Trash2 size={15} />
          {t('common.delete')}
        </Button>
      </div>
    </article>
  );
};
