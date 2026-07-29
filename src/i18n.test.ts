import { describe, it, expect } from 'vitest';
import { t, getLocale } from './i18n';

describe('i18n utility', () => {
  describe('t()', () => {
    it('should return English translation when locale is en', () => {
      expect(t('nav.home', 'en')).toBe('Home');
      expect(t('nav.dashboard', 'en')).toBe('Dashboard');
      expect(t('site.title', 'en')).toBe('AgentClinic');
    });

    it('should return Arabic translation when locale is ar', () => {
      expect(t('nav.home', 'ar')).toBe('الرئيسية');
      expect(t('nav.dashboard', 'ar')).toBe('لوحة التحكم');
      expect(t('site.title', 'ar')).toBe('عيادة الوكلاء');
    });

    it('should fall back to English for missing Arabic keys', () => {
      expect(t('nonexistent.key', 'ar')).toBe('nonexistent.key');
    });

    it('should return the key itself when key does not exist in any locale', () => {
      expect(t('does.not.exist', 'en')).toBe('does.not.exist');
    });

    it('should return all status translations correctly', () => {
      expect(t('common.status.scheduled', 'en')).toBe('scheduled');
      expect(t('common.status.completed', 'en')).toBe('completed');
      expect(t('common.status.cancelled', 'en')).toBe('cancelled');
      expect(t('common.status.scheduled', 'ar')).toBe('مجدول');
      expect(t('common.status.completed', 'ar')).toBe('مكتمل');
      expect(t('common.status.cancelled', 'ar')).toBe('ملغي');
    });
  });

  describe('getLocale()', () => {
    it('should return "ar" when lang param is "ar"', () => {
      expect(getLocale('ar', undefined)).toBe('ar');
    });

    it('should return "en" when lang param is "en"', () => {
      expect(getLocale('en', undefined)).toBe('en');
    });

    it('should default to "en" when no lang specified', () => {
      expect(getLocale(undefined, undefined)).toBe('en');
    });

    it('should use cookie value when no lang param', () => {
      expect(getLocale(undefined, 'ar')).toBe('ar');
    });

    it('should prefer lang param over cookie', () => {
      expect(getLocale('en', 'ar')).toBe('en');
    });

    it('should default to "en" for unknown lang values', () => {
      expect(getLocale('fr', undefined)).toBe('en');
    });
  });
});
