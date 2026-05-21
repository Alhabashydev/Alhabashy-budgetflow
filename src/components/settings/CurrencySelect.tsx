import type { CurrencyCode } from '../../types';
import { supportedCurrencies } from '../../lib/currency';
import { Select } from '../ui/Select';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

export const CurrencySelect = () => {
  const { settings, updateSettings } = useBudgetApp();
  const { t } = useTranslation();
  return (
    <Select
      label={t('settings.currency')}
      value={settings.currency}
      onChange={(event) => updateSettings({ currency: event.target.value as CurrencyCode })}
      options={supportedCurrencies.map((currency) => ({ value: currency.code, label: t(`settings.currencyNames.${currency.code}`) }))}
    />
  );
};
