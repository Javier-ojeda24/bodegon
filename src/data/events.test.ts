import { describe, expect, it } from 'vitest';
import { nights, ticket } from './events';

describe('events copy', () => {
  it('recurring nights do not promise a closing time (regular nights close at 00:00)', () => {
    for (const n of nights) expect(n.text, n.title).not.toMatch(/\b0?3 hs\b/);
    expect(nights[0].text).toContain('Consultá el horario de cada noche');
  });
  it('the 31/12 ticket keeps its 03 hs closing', () => {
    expect(ticket.until).toBe('Hasta las 03 hs');
  });
});
