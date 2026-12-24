import { describe, expect, it } from 'vitest';
import { carta, categoryPhotos } from './menu';
import { photos } from './photos';

describe('category photos', () => {
  it('every menu section id has a category photo key with Spanish alt text', () => {
    for (const s of carta) {
      const cp = categoryPhotos[s.id];
      expect(cp, s.id).toBeDefined();
      expect(cp.key, s.id).toMatch(/^cat-/);
      expect(cp.alt.length, s.id).toBeGreaterThan(10);
    }
  });
  it('has no extra entries and no key is shared between sections', () => {
    expect(Object.keys(categoryPhotos).sort()).toEqual(carta.map((s) => s.id).sort());
    const keys = Object.values(categoryPhotos).map((entry) => entry.key);
    expect(new Set(keys).size).toBe(keys.length);
  });
  it('each key resolves to an img/cat-*.<ext> URL (extension-agnostic)', () => {
    for (const s of carta) {
      const url = photos[categoryPhotos[s.id].key];
      expect(url, s.id).toMatch(/img\/cat-[a-z-]+\.(svg|jpe?g|png|webp)$/);
    }
  });
});
