import { SINISTRES, CHAUFFEURS, MONTHLY_DATA, RISK_FACTORS } from '../data/mock';

export const iaApi = {
  async getPredictions() {
    await new Promise((r) => setTimeout(r, 500));
    const dernierMois = MONTHLY_DATA[MONTHLY_DATA.length - 1];
    const coutMoyen = dernierMois.cout || 38000;
    return {
      prevusMoisProchain: 23,
      hautRisque: CHAUFFEURS.filter((c) => c.score >= 70).length,
      economiesPotentielles: Math.round(coutMoyen * 0.2),
      evolution: MONTHLY_DATA.map((m, i) => ({
        mois: m.mois,
        sinistres: m.sinistres,
        cout: m.cout,
        prevus: m.prevus || (i >= MONTHLY_DATA.length - 3 ? Math.round(m.sinistres * 0.9 + Math.random() * 5) : null),
      })),
      anomalies: SINISTRES.filter((s) => s.suspect),
      facteursRisque: RISK_FACTORS,
    };
  },
};
