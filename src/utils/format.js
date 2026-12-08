// Prices are stored in kobo (integers) and formatted only for display.
export function formatPrice(kobo) {
  return `₦${(kobo / 100).toLocaleString('en-NG')}`
}