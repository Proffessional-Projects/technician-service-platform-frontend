export const formatPrice = (
  value: number | undefined,
  pricingType: 'FIXED' | 'HOURLY',
): string => {
  if (value === undefined || isNaN(value)) return '-';

  // Convert cents to dollars
  const dollarValue = value / 100;

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return pricingType === 'FIXED'
    ? formatter.format(dollarValue)
    : `${formatter.format(dollarValue)}/hr`;
};
