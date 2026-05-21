import { BarChart3, CreditCard, Home, ListChecks, PlusCircle, Settings } from 'lucide-react';

export const navItems = [
  { path: '/', labelKey: 'nav.dashboard', icon: Home },
  { path: '/add', labelKey: 'nav.addExpense', icon: PlusCircle },
  { path: '/transactions', labelKey: 'nav.transactions', icon: CreditCard },
  { path: '/budgets', labelKey: 'nav.budgets', icon: ListChecks },
  { path: '/reports', labelKey: 'nav.reports', icon: BarChart3 },
  { path: '/settings', labelKey: 'nav.settings', icon: Settings },
];
