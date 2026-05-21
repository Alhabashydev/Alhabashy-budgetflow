import { useMemo, useState, type FormEvent } from 'react';
import { CalendarDays, CircleDollarSign, Repeat2 } from 'lucide-react';
import type { Expense, RecurrenceFrequency } from '../../types';
import { paymentMethods } from '../../data/categories';
import { toInputDate } from '../../lib/dateUtils';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';
import { formatCurrency } from '../../lib/currency';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { CategoryChip } from './CategoryChip';

type ExpenseFormValues = Omit<Expense, 'id' | 'createdAt' | 'updatedAt' | 'parentExpenseId' | 'isGenerated'>;

type AddExpenseFormProps = {
  initialExpense?: Expense;
  onDone?: () => void;
  compact?: boolean;
};

const recurrenceOptions: RecurrenceFrequency[] = ['none', 'weekly', 'monthly', 'yearly'];

const createInitialValues = (expense?: Expense): ExpenseFormValues => ({
  title: expense?.title ?? '',
  amount: expense?.amount ?? 0,
  category: expense?.category ?? 'food',
  date: expense?.date ?? toInputDate(),
  paymentMethod: expense?.paymentMethod ?? 'card',
  notes: expense?.notes ?? '',
  place: expense?.place ?? '',
  recurrence: expense?.recurrence ?? 'none',
});

export const AddExpenseForm = ({ initialExpense, onDone, compact = false }: AddExpenseFormProps) => {
  const { categories, settings, addExpense, updateExpense } = useBudgetApp();
  const { t } = useTranslation();
  const [values, setValues] = useState<ExpenseFormValues>(() => createInitialValues(initialExpense));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isEditing = Boolean(initialExpense);

  const amountPreview = useMemo(
    () => formatCurrency(Number(values.amount) || 0, settings.currency, settings.language),
    [settings.currency, settings.language, values.amount],
  );

  const setField = <K extends keyof ExpenseFormValues>(field: K, value: ExpenseFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!values.title.trim()) nextErrors.title = t('validation.required');
    if (!values.date) nextErrors.date = t('validation.invalidDate');
    if (!Number.isFinite(Number(values.amount)) || Number(values.amount) <= 0) {
      nextErrors.amount = t('validation.invalidAmount');
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const payload: ExpenseFormValues = {
      ...values,
      title: values.title.trim(),
      amount: Number(values.amount),
      recurrence: values.recurrence ?? 'none',
      notes: values.notes?.trim() || undefined,
      place: values.place?.trim() || undefined,
    };

    if (initialExpense) {
      updateExpense(initialExpense.id, payload);
      onDone?.();
      return;
    }

    addExpense(payload);
    setValues(createInitialValues());
    onDone?.();
  };

  const panelClass = compact
    ? 'rounded-xl border border-app-line bg-white/[0.025] p-4'
    : 'rounded-2xl border border-app-line bg-app-panel p-5 shadow-card';

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-6'}>
      <div className={panelClass}>
        <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
          <Input
            label={t('expense.amount')}
            name="amount"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={values.amount || ''}
            onChange={(event) => setField('amount', Number(event.target.value))}
            error={errors.amount}
            leading={<CircleDollarSign size={18} />}
            autoFocus
          />
          <Input
            label={t('expense.title')}
            name="title"
            value={values.title}
            placeholder={t('expense.titlePlaceholder')}
            onChange={(event) => setField('title', event.target.value)}
            error={errors.title}
          />
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm text-app-muted">
          <span>{t('common.preview')}:</span>
          <span className="font-medium text-white">{amountPreview}</span>
        </div>
      </div>

      <section className={panelClass}>
        <h2 className="text-sm font-semibold text-white">{t('expense.category')}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <CategoryChip
              key={category.id}
              category={category}
              label={t(`categories.${category.id}`)}
              selected={values.category === category.id}
              onClick={() => setField('category', category.id)}
            />
          ))}
        </div>
      </section>

      <section className={panelClass}>
        <h2 className="text-sm font-semibold text-white">{t('expense.paymentMethod')}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {paymentMethods.map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setField('paymentMethod', method)}
              className={`rounded-full border px-3 py-2 text-sm transition ${values.paymentMethod === method ? 'border-app-indigo bg-app-indigoSoft text-white' : 'border-app-line bg-white/[0.03] text-app-muted hover:border-white/20 hover:text-white'}`}
            >
              {t(`payment.${method}`)}
            </button>
          ))}
        </div>
      </section>

      <section className={panelClass}>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label={t('expense.date')}
            name="date"
            type="date"
            value={values.date}
            onChange={(event) => setField('date', event.target.value)}
            error={errors.date}
            leading={<CalendarDays size={18} />}
          />
          <Select
            label={t('expense.recurrence')}
            name="recurrence"
            value={values.recurrence ?? 'none'}
            onChange={(event) => setField('recurrence', event.target.value as RecurrenceFrequency)}
          >
            {recurrenceOptions.map((option) => (
              <option key={option} value={option}>{t(`recurrence.${option}`)}</option>
            ))}
          </Select>
          <Input
            label={`${t('expense.place')} (${t('common.optional')})`}
            name="place"
            value={values.place ?? ''}
            placeholder={t('expense.placePlaceholder')}
            onChange={(event) => setField('place', event.target.value)}
            leading={<Repeat2 size={18} />}
          />
          <div className="md:col-span-2">
            <Textarea
              label={`${t('expense.notes')} (${t('common.optional')})`}
              name="notes"
              value={values.notes ?? ''}
              placeholder={t('expense.notesPlaceholder')}
              onChange={(event) => setField('notes', event.target.value)}
            />
          </div>
        </div>
      </section>

      <div className={compact ? '' : 'sticky bottom-24 z-20 md:static'}>
        <Button type="submit" variant="primary" size="lg" fullWidth>
          {isEditing ? t('expense.updateSubmit') : t('expense.submit')}
        </Button>
      </div>
    </form>
  );
};
