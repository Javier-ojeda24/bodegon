import { describe, expect, it } from 'vitest';
import { formatPrice } from './format';

describe('formatPrice', () => {
  it.each([
    [11000, '$11.000'],
    [3000, '$3.000'],
    [19500, '$19.500'],
    [65000, '$65.000'],
  ])('%i -> %s', (amount, expected) => {
    expect(formatPrice(amount)).toBe(expected);
  });
});
