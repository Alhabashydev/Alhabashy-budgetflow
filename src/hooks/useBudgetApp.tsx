import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AppData, Budget, Expense, Settings } from '../types';
import { defaultBudget, defaultSettings, createDemoExpenses } from '../data/demoData';
import { defaultCategories } from '../data/categories';
import { clearAppData, exportAppData, loadAppData, saveAppData } from '../lib/storage';
import { generateId } from '../lib/formatters';
import { getDirection, translate } from '../i18n';

type ToastKind = 'success' | 'error' | 'info';

export type ToastMessage = {
  id: string;
  message: string;
  kind: ToastKind;
};

type BudgetAppContextValue = {
  data: AppData;
  expenses: Expense[];
  budget: Budget;
  settings: Settings;
  categories: AppData['categories'];
  toast: ToastMessage | null;
  t: (key: string, params?: Record<string, string | number>) => string;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt' | 'parentExpenseId' | 'isGenerated'>) => void;
  updateExpense: (id: string, expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt' | 'parentExpenseId' | 'isGenerated'>) => void;
  deleteExpense: (id: string) => void;
  updateBudget: (budget: Budget) => void;
  resetBudget: (type: 'monthly' | 'weekly') => void;
  updateSettings: (settings: Partial<Settings>) => void;
  loadDemoData: () => void;
  clearDemoData: () => void;
  exportData: () => void;
  importData: (data: AppData) => void;
  resetAllData: () => void;
  showToast: (message: string, kind?: ToastKind) => void;
  hideToast: () => void;
};

const BudgetAppContext = createContext<BudgetAppContextValue | undefined>(undefined);

export const BudgetAppProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<AppData>(() => loadAppData());
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  useEffect(() => {
    document.documentElement.dir = getDirection(data.settings.language);
    document.documentElement.lang = data.settings.language;
  }, [data.settings.language]);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => translate(data.settings.language, key, params),
    [data.settings.language],
  );

  const showToast = useCallback((message: string, kind: ToastKind = 'success') => {
    const id = generateId();
    setToast({ id, message, kind });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2600);
  }, []);

  const hideToast = useCallback(() => setToast(null), []);

  const addExpense = useCallback(
    (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt' | 'parentExpenseId' | 'isGenerated'>) => {
      const now = new Date().toISOString();
      setData((current) => ({
        ...current,
        expenses: [{ ...expense, recurrence: expense.recurrence ?? 'none', id: generateId(), createdAt: now, updatedAt: now }, ...current.expenses],
      }));
      showToast(t('toast.expenseAdded'));
    },
    [showToast, t],
  );

  const updateExpense = useCallback(
    (id: string, expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt' | 'parentExpenseId' | 'isGenerated'>) => {
      const targetId = id.split(':')[0];
      setData((current) => ({
        ...current,
        expenses: current.expenses.map((item) =>
          item.id === targetId ? { ...item, ...expense, recurrence: expense.recurrence ?? 'none', updatedAt: new Date().toISOString() } : item,
        ),
      }));
      showToast(t('toast.expenseUpdated'));
    },
    [showToast, t],
  );

  const deleteExpense = useCallback(
    (id: string) => {
      const targetId = id.split(':')[0];
      setData((current) => ({
        ...current,
        expenses: current.expenses.filter((expense) => expense.id !== targetId),
      }));
      showToast(t('toast.expenseDeleted'));
    },
    [showToast, t],
  );

  const updateBudget = useCallback(
    (budget: Budget) => {
      setData((current) => ({ ...current, budget }));
      showToast(t('toast.budgetUpdated'));
    },
    [showToast, t],
  );

  const resetBudget = useCallback(
    (type: 'monthly' | 'weekly') => {
      setData((current) => ({
        ...current,
        budget: {
          ...current.budget,
          ...(type === 'monthly'
            ? { monthlyAmount: 0, monthlyStartDate: new Date().toISOString().slice(0, 10), notes: '' }
            : { weeklyAmount: 0, weeklyStartDate: new Date().toISOString().slice(0, 10), notes: '' }),
        },
      }));
      showToast(t('toast.budgetReset'));
    },
    [showToast, t],
  );

  const updateSettings = useCallback(
    (settings: Partial<Settings>) => {
      setData((current) => ({ ...current, settings: { ...current.settings, ...settings } }));
      showToast(translate(settings.language ?? data.settings.language, 'toast.settingsUpdated'));
    },
    [data.settings.language, showToast],
  );

  const loadDemoData = useCallback(() => {
    setData((current) => ({
      ...current,
      expenses: createDemoExpenses(),
      budget: defaultBudget,
      categories: defaultCategories,
      settings: { ...current.settings, demoDataEnabled: true },
    }));
    showToast(t('toast.demoLoaded'));
  }, [showToast, t]);

  const clearDemoData = useCallback(() => {
    setData((current) => ({ ...current, expenses: [], settings: { ...current.settings, demoDataEnabled: false } }));
    showToast(t('toast.demoCleared'));
  }, [showToast, t]);

  const exportData = useCallback(() => {
    const blob = new Blob([exportAppData(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `budgetflow-export-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(t('toast.dataExported'));
  }, [data, showToast, t]);

  const importData = useCallback(
    (incoming: AppData) => {
      setData({
        expenses: incoming.expenses ?? [],
        budget: incoming.budget ?? defaultBudget,
        settings: incoming.settings ?? defaultSettings,
        categories: incoming.categories?.length ? incoming.categories : defaultCategories,
      });
      showToast(t('toast.dataImported'));
    },
    [showToast, t],
  );

  const resetAllData = useCallback(() => {
    clearAppData();
    const initial: AppData = {
      expenses: [],
      budget: { ...defaultBudget, monthlyAmount: 0, weeklyAmount: 0, notes: '' },
      settings: { ...defaultSettings, demoDataEnabled: false },
      categories: defaultCategories,
    };
    setData(initial);
    showToast(t('toast.dataReset'));
  }, [showToast, t]);

  const value = useMemo<BudgetAppContextValue>(
    () => ({
      data,
      expenses: data.expenses,
      budget: data.budget,
      settings: data.settings,
      categories: data.categories,
      toast,
      t,
      addExpense,
      updateExpense,
      deleteExpense,
      updateBudget,
      resetBudget,
      updateSettings,
      loadDemoData,
      clearDemoData,
      exportData,
      importData,
      resetAllData,
      showToast,
      hideToast,
    }),
    [
      data,
      toast,
      t,
      addExpense,
      updateExpense,
      deleteExpense,
      updateBudget,
      resetBudget,
      updateSettings,
      loadDemoData,
      clearDemoData,
      exportData,
      importData,
      resetAllData,
      showToast,
      hideToast,
    ],
  );

  return <BudgetAppContext.Provider value={value}>{children}</BudgetAppContext.Provider>;
};

export const useBudgetApp = () => {
  const context = useContext(BudgetAppContext);
  if (!context) {
    throw new Error('useBudgetApp must be used inside BudgetAppProvider');
  }
  return context;
};

export const useTranslation = () => {
  const { t, settings } = useBudgetApp();
  return { t, language: settings.language, direction: getDirection(settings.language) };
};
