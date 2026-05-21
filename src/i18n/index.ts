import { ar } from './ar';
import { en } from './en';
import type { Language } from '../types';

interface TranslationTree {
  [key: string]: string | TranslationTree;
}

export const dictionaries: Record<Language, TranslationTree> = { en, ar };

export const supportedLanguages = [
  { code: 'en' as const, labelKey: 'settings.languageNames.en' },
  { code: 'ar' as const, labelKey: 'settings.languageNames.ar' },
];

export const getDirection = (language: Language) => (language === 'ar' ? 'rtl' : 'ltr');

const getNestedValue = (dictionary: TranslationTree, key: string): string | undefined => {
  const value = key.split('.').reduce<string | TranslationTree | undefined>((current, segment) => {
    if (!current || typeof current === 'string') return undefined;
    return current[segment];
  }, dictionary);

  return typeof value === 'string' ? value : undefined;
};

export const translate = (
  language: Language,
  key: string,
  params?: Record<string, string | number>,
): string => {
  const value = getNestedValue(dictionaries[language], key) ?? getNestedValue(dictionaries.en, key) ?? key;

  if (!params) return value;

  return Object.entries(params).reduce(
    (text, [paramKey, paramValue]) => text.split(`{{${paramKey}}}`).join(String(paramValue)),
    value,
  );
};
