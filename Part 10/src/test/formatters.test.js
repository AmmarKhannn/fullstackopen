import { formatCount, formatDate } from '../utils/formatters';

describe('formatters', () => {
  test('formatCount formats thousands with k suffix rounded to one decimal', () => {
    expect(formatCount(21856)).toBe('21.9k');
    expect(formatCount(1619)).toBe('1.6k');
    expect(formatCount(1000)).toBe('1k');
    expect(formatCount(999)).toBe('999');
    expect(formatCount(0)).toBe('0');
  });

  test('formatDate formats ISO dates as DD.MM.YYYY', () => {
    expect(formatDate('2026-12-11T19:00:14.894Z')).toMatch(/^\d{2}\.\d{2}\.2026$/);
    expect(formatDate('')).toBe('');
  });
});
