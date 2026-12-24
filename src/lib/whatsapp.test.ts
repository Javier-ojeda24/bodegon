import { describe, expect, it } from 'vitest';
import { buildWhatsAppUrl, buildTelUrl } from './whatsapp';

describe('buildWhatsAppUrl', () => {
  it('returns the plain wa.me url without message', () => {
    expect(buildWhatsAppUrl()).toBe('https://wa.me/5491176497510');
  });
  it('encodes accents, spaces and exclamation marks', () => {
    expect(buildWhatsAppUrl('Hola! Quisiera reservar una mesa en La Clarita.')).toBe(
      'https://wa.me/5491176497510?text=' +
        encodeURIComponent('Hola! Quisiera reservar una mesa en La Clarita.'),
    );
    const url = buildWhatsAppUrl('¿Qué shows tienen? Sí');
    expect(url).toContain('%C2%BFQu%C3%A9%20shows%20tienen%3F%20S%C3%AD');
  });
  it('does not double encode', () => {
    const url = buildWhatsAppUrl('a b');
    expect(url.endsWith('?text=a%20b')).toBe(true);
    expect(url).not.toContain('%25');
  });
});

describe('buildTelUrl', () => {
  it('returns a tel: url with the international number, distinct from wa.me', () => {
    expect(buildTelUrl()).toBe('tel:+5491176497510');
    expect(buildTelUrl()).not.toContain('wa.me');
  });
});
