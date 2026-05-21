import type { AppData, Expense } from '../types';
import { createInitialAppData, defaultBudget, defaultSettings } from '../data/demoData';
import { defaultCategories } from '../data/categories';

const STORAGE_KEY = 'budgetflow:v2';
const LEGACY_KEY = 'budgetflow:v1';

const normalizeExpense = (expense: Expense): Expense => ({
  ...expense,
  recurrence: expense.recurrence ?? 'none',
});

const normalizeData = (parsed: AppData): AppData => ({
  expenses: Array.isArray(parsed.expenses) ? parsed.expenses.map(normalizeExpense) : [],
  budget: parsed.budget ?? defaultBudget,
  settings: parsed.settings ?? defaultSettings,
  categories: parsed.categories?.length ? parsed.categories : defaultCategories,
});

export const loadAppData = (): AppData => {
  if (typeof localStorage === 'undefined') return createInitialAppData();

  const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_KEY);
  if (!raw) {
    const initial = createInitialAppData();
    saveAppData(initial);
    return initial;
  }

  try {
    const parsed = JSON.parse(raw) as AppData;
    if (!Array.isArray(parsed.expenses) || !parsed.budget || !parsed.settings || !Array.isArray(parsed.categories)) {
      throw new Error('Invalid stored data');
    }
    const normalized = normalizeData(parsed);
    saveAppData(normalized);
    return normalized;
  } catch {
    const initial = createInitialAppData();
    saveAppData(initial);
    return initial;
  }
};

export const saveAppData = (data: AppData): void => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const clearAppData = (): void => {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_KEY);
};

export const exportAppData = (data: AppData): string => JSON.stringify(data, null, 2);
