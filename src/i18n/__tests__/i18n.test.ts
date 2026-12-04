import { describe, expect, it } from 'vitest';
import enMessages from '../../../messages/en.json';
import odMessages from '../../../messages/od.json';
import { routing } from '../routing';
import { defaultLocale, locales } from '../request';

type Messages = Record<string, unknown>;

// Flattens nested message objects into dot-separated keys
const flattenKeys = (obj: Messages, prefix = ''): string[] =>
  Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return value && typeof value === 'object'
      ? flattenKeys(value as Messages, path)
      : [path];
  });

describe('routing config', () => {
  it('supports English and Odia', () => {
    expect(routing.locales).toEqual(['en', 'od']);
  });

  it('defaults to English with as-needed prefixes', () => {
    expect(routing.defaultLocale).toBe('en');
    expect(routing.localePrefix).toBe('as-needed');
  });

  it('re-exports locales and default locale from request config', () => {
    expect(locales).toEqual(routing.locales);
    expect(defaultLocale).toBe(routing.defaultLocale);
  });
});

describe('translation messages', () => {
  it('has the same keys in English and Odia', () => {
    const enKeys = flattenKeys(enMessages).sort();
    const odKeys = flattenKeys(odMessages).sort();
    expect(odKeys).toEqual(enKeys);
  });

  it('has no empty translation values', () => {
    const empty = (obj: Messages, prefix = ''): string[] =>
      Object.entries(obj).flatMap(([key, value]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        if (value && typeof value === 'object') {
          return empty(value as Messages, path);
        }
        return typeof value === 'string' && value.trim() === '' ? [path] : [];
      });
    expect(empty(enMessages)).toEqual([]);
    expect(empty(odMessages)).toEqual([]);
  });

  it('includes the navigation and home keys used by the header', () => {
    const keys = flattenKeys(enMessages);
    expect(keys).toEqual(
      expect.arrayContaining([
        'navigation.home',
        'navigation.about',
        'navigation.contact',
        'home.heroTitle',
      ])
    );
  });
});
