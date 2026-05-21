# BudgetFlow

BudgetFlow is a complete frontend-only personal expense and budget tracker built with React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Recharts, and LocalStorage.

It uses a calm Linear-inspired dark interface and focuses on fast personal money clarity: weekly budget, monthly budget, expenses, recurring expenses, reports, summaries, multi-language support, and multi-currency display.

## Features

- Dashboard with monthly and weekly budget progress
- Safe-to-spend-today calculation
- Add, edit, delete, search, filter, and sort expenses
- Quick Add Expense modal available from desktop header and mobile floating button
- Recurring expenses with weekly, monthly, and yearly repeat options
- Transaction detail modal with category, payment method, date, place, notes, and recurrence info
- Mobile-first transaction cards grouped by date
- Desktop transaction table
- Weekly and monthly close summaries
- Reports with category chart, weekly chart, daily trend, top categories, averages, and largest expense
- Budget page for monthly and weekly budget editing
- Settings page for language, currency, first day of week, demo data, import/export, and reset
- English and Arabic localization
- Automatic RTL/LTR direction switching
- Multi-currency display formatting using Intl.NumberFormat
- LocalStorage persistence after refresh
- Realistic demo data

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Recharts
- LocalStorage

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Folder Structure

```txt
src/
  components/
    layout/
    ui/
    dashboard/
    expenses/
    budgets/
    reports/
    settings/
  data/
  hooks/
  i18n/
  lib/
  types/
  pages/
  App.tsx
  main.tsx
  index.css
```

## LocalStorage

BudgetFlow stores all data locally in the browser under:

```txt
budgetflow:v2
```

Stored data includes:

- Expenses
- Recurring expense settings
- Budgets
- Categories
- Language and currency settings
- Demo data setting

No backend, auth, database, payment system, or live API is used.

## Multi-Language System

Translations are stored in:

```txt
src/i18n/en.ts
src/i18n/ar.ts
src/i18n/index.ts
```

The app uses `useTranslation()` and `t("key.name")` so user-facing text is not hardcoded inside components.

Arabic mode sets the document direction to `rtl`. English mode sets it to `ltr`.

## Multi-Currency System

Currencies are defined in:

```txt
src/lib/currency.ts
```

Supported currencies:

- AED
- SAR
- USD
- EUR
- EGP
- KWD
- QAR
- BHD
- OMR

Changing currency updates display formatting only. It does not convert past amounts using exchange rates.

## Recurring Expenses

Each expense can repeat:

- Does not repeat
- Weekly
- Monthly
- Yearly

Recurring expenses are expanded into generated visible transactions for the current reporting windows. Editing or deleting a generated occurrence affects the original recurring expense.

## Future Backend Ideas

- User accounts
- Cloud sync
- Shared household budgets
- Real database storage
- Bank import support
- Advanced recurring rules
- Category budget limits
- PWA install mode
- Notifications for budget warnings
