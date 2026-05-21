export type Language = 'en' | 'ar';

export type CurrencyCode =
  | 'AED'
  | 'SAR'
  | 'USD'
  | 'EUR'
  | 'EGP'
  | 'KWD'
  | 'QAR'
  | 'BHD'
  | 'OMR';

export type FirstDayOfWeek = 'saturday' | 'sunday' | 'monday';

export type BudgetStatusKey = 'onTrack' | 'watch' | 'closeToLimit' | 'overBudget';

export type SortKey = 'newest' | 'oldest' | 'highest' | 'lowest';

export type RecurrenceFrequency = 'none' | 'weekly' | 'monthly' | 'yearly';

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  paymentMethod: string;
  notes?: string;
  place?: string;
  recurrence?: RecurrenceFrequency;
  parentExpenseId?: string;
  isGenerated?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Budget = {
  monthlyAmount: number;
  weeklyAmount: number;
  monthlyStartDate: string;
  weeklyStartDate: string;
  notes?: string;
};

export type Settings = {
  language: Language;
  currency: CurrencyCode;
  firstDayOfWeek: FirstDayOfWeek;
  demoDataEnabled: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  color?: string;
  isDefault: boolean;
};

export type AppData = {
  expenses: Expense[];
  budget: Budget;
  settings: Settings;
  categories: Category[];
};

export type TransactionFiltersState = {
  search: string;
  category: string;
  paymentMethod: string;
  fromDate: string;
  toDate: string;
  sort: SortKey;
};
