export function formatPrice(amount) {
  return `₹${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`;
}
