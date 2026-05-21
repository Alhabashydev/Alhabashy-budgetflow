import type { AppData, Budget, Expense, Settings } from '../types';
import { defaultCategories } from './categories';
import { generateId } from '../lib/formatters';
import { toInputDate } from '../lib/dateUtils';

export const defaultSettings: Settings = {
  language: 'en',
  currency: 'AED',
  firstDayOfWeek: 'saturday',
  demoDataEnabled: true,
};

export const defaultBudget: Budget = {
  monthlyAmount: 4200,
  weeklyAmount: 950,
  monthlyStartDate: toInputDate(new Date()),
  weeklyStartDate: toInputDate(new Date()),
  notes: 'Keep daily spending calm and intentional.',
};

const daysAgo = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return toInputDate(date);
};

export const createDemoExpenses = (): Expense[] => {
  const now = new Date().toISOString();
  const sample: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>[] = [
    { title: 'Lunch with friends', amount: 68, category: 'food', paymentMethod: 'card', date: daysAgo(0), place: 'Downtown Cafe', notes: 'Shared meal after work' },
    { title: 'Morning coffee', amount: 22, category: 'coffee', paymentMethod: 'applePay', date: daysAgo(0), place: 'Coffee Bar' },
    { title: 'Fuel refill', amount: 145, category: 'fuel', paymentMethod: 'card', date: daysAgo(1), place: 'ADNOC' },
    { title: 'Groceries', amount: 260, category: 'groceries', paymentMethod: 'card', date: daysAgo(2), place: 'Carrefour', notes: 'Weekly home items' },
    { title: 'Gym supplement', amount: 95, category: 'gym', paymentMethod: 'onlinePayment', date: daysAgo(3), place: 'Online store' },
    { title: 'Streaming subscription', amount: 39, category: 'subscriptions', paymentMethod: 'card', date: daysAgo(5), place: 'App Store', recurrence: 'monthly' },
    { title: 'Taxi ride', amount: 34, category: 'transport', paymentMethod: 'cash', date: daysAgo(6), place: 'City center' },
    { title: 'Family dinner', amount: 180, category: 'family', paymentMethod: 'card', date: daysAgo(8), place: 'Restaurant' },
    { title: 'Mobile bill', amount: 160, category: 'bills', paymentMethod: 'onlinePayment', date: daysAgo(12), place: 'Telecom app', recurrence: 'monthly' },
  ];

  return sample.map((expense) => ({
    ...expense,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }));
};

export const createInitialAppData = (): AppData => ({
  expenses: createDemoExpenses(),
  budget: defaultBudget,
  settings: defaultSettings,
  categories: defaultCategories,
});
