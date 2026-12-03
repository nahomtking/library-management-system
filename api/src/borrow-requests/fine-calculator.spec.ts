import { describe, expect, it } from 'vitest';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('returns zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-10T10:00:00Z');
    const returnDate = new Date('2026-12-10T10:00:00Z');

    expect(calculateFine(dueDate, returnDate, 10)).toBe(0);
  });

  it('calculates a fine for a late return', () => {
    const dueDate = new Date('2026-12-10T10:00:00Z');
    const returnDate = new Date('2026-12-12T10:00:00Z');

    expect(calculateFine(dueDate, returnDate, 10)).toBe(20);
  });
});