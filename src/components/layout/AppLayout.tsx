import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { MobileBottomNav } from './MobileBottomNav';
import { Header } from './Header';
import { Button } from '../ui/Button';
import { Toast } from '../ui/Toast';
import { QuickAddExpenseModal } from '../expenses/QuickAddExpenseModal';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

export const AppLayout = () => {
  const { toast } = useBudgetApp();
  const { t } = useTranslation();
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  return (
    <div className="min-h-screen bg-app-bg text-white">
      <Sidebar />
      <main className="min-h-screen px-4 pb-32 md:ms-72 md:px-8 md:pb-10">
        <Header onQuickAdd={() => setQuickAddOpen(true)} />
        <div className="mx-auto max-w-6xl py-6">
          <Outlet context={{ openQuickAdd: () => setQuickAddOpen(true) }} />
        </div>
      </main>
      <Button
        className="fixed bottom-[5.8rem] end-5 z-40 h-14 w-14 rounded-full p-0 shadow-soft md:hidden"
        variant="primary"
        aria-label={t('expense.addExpense')}
        onClick={() => setQuickAddOpen(true)}
      >
        <Plus size={22} />
      </Button>
      <MobileBottomNav />
      <QuickAddExpenseModal open={quickAddOpen} onClose={() => setQuickAddOpen(false)} />
      <Toast toast={toast} />
    </div>
  );
};
