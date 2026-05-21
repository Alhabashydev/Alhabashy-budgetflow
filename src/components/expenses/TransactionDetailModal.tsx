import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, CreditCard, MapPin, Pencil, Repeat2, StickyNote, Tag, Trash2, X } from 'lucide-react';
import type { Expense } from '../../types';
import { formatCurrency } from '../../lib/currency';
import { formatDate } from '../../lib/dateUtils';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';
import { Button } from '../ui/Button';

type TransactionDetailModalProps = {
  expense: Expense | null;
  onClose: () => void;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
};

export const TransactionDetailModal = ({ expense, onClose, onEdit, onDelete }: TransactionDetailModalProps) => {
  const { settings, categories } = useBudgetApp();
  const { t } = useTranslation();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (expense) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expense, onClose]);

  if (!expense) return null;

  const category = categories.find((item) => item.id === expense.category);
  const recurrence = expense.recurrence ?? 'none';

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/72 p-0 backdrop-blur-md md:items-center md:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          className="w-full rounded-t-[22px] border border-app-line bg-app-bg p-5 shadow-soft md:max-w-lg md:rounded-2xl"
          initial={{ y: 24, scale: 0.98, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          exit={{ y: 24, scale: 0.98, opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.18em] text-app-faint">{t('transactions.detail')}</p>
              <h2 className="mt-2 truncate text-2xl font-semibold tracking-tight text-white">{expense.title}</h2>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatCurrency(expense.amount, settings.currency, settings.language)}
              </p>
            </div>
            <button onClick={onClose} className="rounded-full p-2 text-app-faint transition hover:bg-white/5 hover:text-white" aria-label={t('common.close')}>
              <X size={18} />
            </button>
          </div>

          <div className="mt-5 grid gap-2">
            <DetailRow icon={<Tag size={16} />} label={t('expense.category')} value={t(`categories.${expense.category}`)} color={category?.color} />
            <DetailRow icon={<CreditCard size={16} />} label={t('expense.paymentMethod')} value={t(`payment.${expense.paymentMethod}`)} />
            <DetailRow icon={<CalendarDays size={16} />} label={t('expense.date')} value={formatDate(expense.date, settings.language)} />
            <DetailRow icon={<Repeat2 size={16} />} label={t('expense.recurrence')} value={t(`recurrence.${recurrence}`)} />
            {expense.place ? <DetailRow icon={<MapPin size={16} />} label={t('expense.place')} value={expense.place} /> : null}
            {expense.notes ? <DetailRow icon={<StickyNote size={16} />} label={t('expense.notes')} value={expense.notes} large /> : null}
            {expense.isGenerated ? (
              <p className="rounded-xl border border-app-indigo/20 bg-app-indigoSoft px-3 py-2 text-xs leading-5 text-app-muted">
                {t('transactions.generatedRecurringNote')}
              </p>
            ) : null}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={() => onEdit(expense)}>
              <Pencil size={16} />
              {t('common.edit')}
            </Button>
            <Button variant="danger" onClick={() => onDelete(expense)}>
              <Trash2 size={16} />
              {t('common.delete')}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

type DetailRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  color?: string;
  large?: boolean;
};

const DetailRow = ({ icon, label, value, color, large }: DetailRowProps) => (
  <div className="rounded-xl border border-app-line bg-white/[0.025] p-3">
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-app-faint">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-app-faint">{label}</p>
        <p className={`${large ? 'whitespace-pre-wrap leading-6' : 'truncate'} mt-1 text-sm font-medium text-white`}>
          {color ? <span className="me-2 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: color }} /> : null}
          {value}
        </p>
      </div>
    </div>
  </div>
);
