import type { Language } from '../../types';
import { supportedLanguages } from '../../i18n';
import { Select } from '../ui/Select';
import { useBudgetApp, useTranslation } from '../../hooks/useBudgetApp';

export const LanguageSelect = () => {
  const { settings, updateSettings } = useBudgetApp();
  const { t } = useTranslation();
  return (
    <Select
      label={t('settings.language')}
      value={settings.language}
      onChange={(event) => updateSettings({ language: event.target.value as Language })}
      options={supportedLanguages.map((language) => ({ value: language.code, label: t(language.labelKey) }))}
    />
  );
};
