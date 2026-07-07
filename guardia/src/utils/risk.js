export const getRiskColor = (score) => {
  if (score >= 70) return "#EF4444";
  if (score >= 40) return "#F59E0B";
  return "#10B981";
};

export const getRiskLabel = (score) => {
  if (score >= 70) return "HAUT RISQUE";
  if (score >= 40) return "RISQUE MODÉRÉ";
  return "FAIBLE RISQUE";
};

export const getRiskBadgeClass = (score) => {
  if (score >= 70) return "g-badge-high";
  if (score >= 40) return "g-badge-med";
  return "g-badge-low";
};
