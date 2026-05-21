import type { TransactionFiltersState } from '../../types';
import { paymentMethods } from '../../data/categories';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

type TransactionFiltersProps = {
  filters: TransactionFiltersState;
  onChange: (filters: TransactionFiltersState) => void;
};

export const defaultTransactionFilters: TransactionFiltersState = {
  search: '',
  category: 'all',
  paymentMethod: 'all',
  fromDate: '',
  toDate: '',
  sort: 'newest',
};

export const TransactionFilters = ({ filters, onChange }: TransactionFiltersProps) => {
  const { categories } = useBudgetApp();
  const { t } = useTranslation();
  const setField = <K extends keyof TransactionFiltersState>(field: K, value: TransactionFiltersState[K]) =>
    onChange({ ...filters, [field]: value });

  return (
    <section className="rounded-2xl border border-app-line bg-app-panel p-4 shadow-card">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        <div className="md:col-span-2">
          <Input
            aria-label={t('common.search')}
            placeholder={t('filters.searchPlaceholder')}
            value={filters.search}
            onChange={(event) => setField('search', event.target.value)}
          />
        </div>
        <Select
          label={t('filters.category')}
          value={filters.category}
          onChange={(event) => setField('category', event.target.value)}
          options={[{ value: 'all', label: t('common.all') }, ...categories.map((category) => ({ value: category.id, label: t(`categories.${category.id}`) }))]}
        />
        <Select
          label={t('filters.paymentMethod')}
          value={filters.paymentMethod}
          onChange={(event) => setField('paymentMethod', event.target.value)}
          options={[{ value: 'all', label: t('common.all') }, ...paymentMethods.map((method) => ({ value: method, label: t(`payment.${method}`) }))]}
        />
        <Select
          label={t('filters.sort')}
          value={filters.sort}
          onChange={(event) => setField('sort', event.target.value as TransactionFiltersState['sort'])}
          options={[
            { value: 'newest', label: t('sort.newest') },
            { value: 'oldest', label: t('sort.oldest') },
            { value: 'highest', label: t('sort.highest') },
            { value: 'lowest', label: t('sort.lowest') },
          ]}
        />
        <div className="flex items-end">
          <Button variant="secondary" fullWidth onClick={() => onChange(defaultTransactionFilters)}>
            {t('filters.clearFilters')}
          </Button>
        </div>
        <Input
          label={t('filters.fromDate')}
          type="date"
          value={filters.fromDate}
          onChange={(event) => setField('fromDate', event.target.value)}
        />
        <Input
          label={t('filters.toDate')}
          type="date"
          value={filters.toDate}
          onChange={(event) => setField('toDate', event.target.value)}
        />
      </div>
    </section>
  );
};
