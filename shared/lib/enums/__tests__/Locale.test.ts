import { Locale } from '../Locale';

describe('Locale Enum', () => {
  it('should have correct values for each Locale', () => {
    expect(Locale.en).toBe('en');
    expect(Locale.ru).toBe('ru');
  });

  it('should contain the correct keys', () => {
    expect(Object.keys(Locale)).toEqual(['en', 'ru']);
  });
});