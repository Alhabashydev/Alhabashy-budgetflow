import type { Category } from '../types';

export const defaultCategories: Category[] = [
  { id: 'food', name: 'Food', icon: 'Utensils', color: '#7DD3A8', isDefault: true },
  { id: 'coffee', name: 'Coffee', icon: 'Coffee', color: '#C4A484', isDefault: true },
  { id: 'groceries', name: 'Groceries', icon: 'ShoppingBasket', color: '#8DD6A5', isDefault: true },
  { id: 'transport', name: 'Transport', icon: 'Bus', color: '#8EA7FF', isDefault: true },
  { id: 'fuel', name: 'Fuel', icon: 'Fuel', color: '#EABF6A', isDefault: true },
  { id: 'bills', name: 'Bills', icon: 'ReceiptText', color: '#B5B5C3', isDefault: true },
  { id: 'rent', name: 'Rent', icon: 'Home', color: '#D8B4FE', isDefault: true },
  { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag', color: '#F0ABFC', isDefault: true },
  { id: 'entertainment', name: 'Entertainment', icon: 'Gamepad2', color: '#FCA5A5', isDefault: true },
  { id: 'gym', name: 'Gym', icon: 'Dumbbell', color: '#A7F3D0', isDefault: true },
  { id: 'health', name: 'Health', icon: 'HeartPulse', color: '#FB7185', isDefault: true },
  { id: 'education', name: 'Education', icon: 'GraduationCap', color: '#93C5FD', isDefault: true },
  { id: 'travel', name: 'Travel', icon: 'Plane', color: '#67E8F9', isDefault: true },
  { id: 'subscriptions', name: 'Subscriptions', icon: 'RefreshCcw', color: '#C4B5FD', isDefault: true },
  { id: 'family', name: 'Family', icon: 'Users', color: '#FDBA74', isDefault: true },
  { id: 'other', name: 'Other', icon: 'CircleDollarSign', color: '#A1A1AA', isDefault: true },
];

export const paymentMethods = [
  'cash',
  'card',
  'bankTransfer',
  'applePay',
  'onlinePayment',
  'other',
] as const;
