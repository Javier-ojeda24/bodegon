/** Formats an integer ARS amount as '$11.000' (dot thousands, no spaces). */
export function formatPrice(amount: number): string {
  return '$' + String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
