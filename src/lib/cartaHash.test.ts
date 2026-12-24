import { describe, expect, it } from 'vitest';
import { parseCartaHash } from './cartaHash';
import { site } from '../data/site';

const ids = ['entradas', 'principales', 'pastas'];

describe('parseCartaHash', () => {
  it('returns the id for a valid #carta-<id>', () => {
    expect(parseCartaHash('#carta-pastas', ids)).toBe('pastas');
  });
  it('returns null for an unknown id', () => {
    expect(parseCartaHash('#carta-sushi', ids)).toBeNull();
  });
  it('returns null for empty hash and bare #', () => {
    expect(parseCartaHash('', ids)).toBeNull();
    expect(parseCartaHash('#', ids)).toBeNull();
  });
  it('returns null for #carta alone', () => {
    expect(parseCartaHash('#carta', ids)).toBeNull();
    expect(parseCartaHash('#carta-', ids)).toBeNull();
  });
  it('returns null for other anchors', () => {
    expect(parseCartaHash('#shows', ids)).toBeNull();
    expect(parseCartaHash('#visitanos', ids)).toBeNull();
  });
});

describe('delivery message', () => {
  it('describes delivery and takeaway as one service', () => {
    expect(site.messages.takeaway).toBe('Hola! Quisiera hacer un pedido (delivery o para llevar).');
  });
});
