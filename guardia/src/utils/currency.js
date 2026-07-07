export const formatCurrency = (value) => {
  if (value == null || isNaN(value)) return "0 DT";
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value) + " DT";
};
