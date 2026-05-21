import { AddExpenseForm } from '../components/expenses/AddExpenseForm';
import { useTranslation } from '../hooks/useBudgetApp';

export const AddExpensePage = () => {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-white">{t('expense.addExpense')}</h2>
        <p className="mt-2 text-sm leading-6 text-app-muted">{t('dashboard.subtitle')}</p>
      </section>
      <AddExpenseForm />
    </div>
  );
};
