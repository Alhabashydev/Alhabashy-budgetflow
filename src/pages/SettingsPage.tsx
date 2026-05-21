import { useRef, useState } from 'react';
import type { AppData, FirstDayOfWeek } from '../types';
import { useBudgetApp, useTranslation } from '../hooks/useBudgetApp';
import { getCurrencyPreview } from '../lib/currency';
import { Button } from '../components/ui/Button';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { Select } from '../components/ui/Select';
import { SettingsCard } from '../components/ui/SettingsCard';
import { LanguageSelect } from '../components/settings/LanguageSelect';
import { CurrencySelect } from '../components/settings/CurrencySelect';

const isValidImport = (data: unknown): data is AppData => {
  if (!data || typeof data !== 'object') return false;
  const value = data as Partial<AppData>;
  return Array.isArray(value.expenses) && Boolean(value.budget) && Boolean(value.settings) && Array.isArray(value.categories);
};

export const SettingsPage = () => {
  const { settings, updateSettings, loadDemoData, clearDemoData, exportData, importData, resetAllData, showToast } = useBudgetApp();
  const { t } = useTranslation();
  const [resetOpen, setResetOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImport = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!isValidImport(parsed)) throw new Error('Invalid import');
        importData(parsed);
      } catch {
        showToast(t('validation.importFailed'), 'error');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-white">{t('settings.title')}</h2>
        <p className="mt-2 text-sm leading-6 text-app-muted">{t('settings.subtitle')}</p>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <SettingsCard title={t('settings.appearanceLanguage')} description={t('settings.currencyNote')}>
          <div className="grid gap-4">
            <LanguageSelect />
            <CurrencySelect />
            <Select
              label={t('settings.firstDayOfWeek')}
              value={settings.firstDayOfWeek}
              onChange={(event) => updateSettings({ firstDayOfWeek: event.target.value as FirstDayOfWeek })}
              options={[
                { value: 'saturday', label: t('firstDay.saturday') },
                { value: 'sunday', label: t('firstDay.sunday') },
                { value: 'monday', label: t('firstDay.monday') },
              ]}
            />
            <div className="rounded-xl border border-app-line bg-white/[0.025] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-app-faint">{t('settings.currencyPreview')}</p>
              <p className="mt-2 text-lg font-semibold text-white">{getCurrencyPreview(settings.currency, settings.language)}</p>
            </div>
          </div>
        </SettingsCard>

        <SettingsCard title={t('settings.demoData')} description={t('settings.demoDataDescription')}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="primary" onClick={loadDemoData}>{t('settings.loadDemoData')}</Button>
            <Button variant="secondary" onClick={clearDemoData}>{t('settings.clearDemoData')}</Button>
          </div>
        </SettingsCard>

        <SettingsCard title={t('settings.dataTools')}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="secondary" onClick={exportData}>{t('settings.exportData')}</Button>
            <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>{t('settings.importData')}</Button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept="application/json"
              onChange={(event) => handleImport(event.target.files?.[0])}
            />
          </div>
        </SettingsCard>

        <SettingsCard title={t('common.dangerZone')}>
          <Button variant="danger" onClick={() => setResetOpen(true)}>{t('settings.resetAllData')}</Button>
        </SettingsCard>
      </div>

      <ConfirmModal
        open={resetOpen}
        title={t('settings.resetAllTitle')}
        message={t('settings.resetAllMessage')}
        confirmLabel={t('settings.resetAllData')}
        onConfirm={() => {
          resetAllData();
          setResetOpen(false);
        }}
        onCancel={() => setResetOpen(false)}
      />
    </div>
  );
};
