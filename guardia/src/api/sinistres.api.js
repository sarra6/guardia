import { SINISTRES } from '../data/mock';

export const sinistresApi = {
  async getAll() {
    await new Promise((r) => setTimeout(r, 300));
    return SINISTRES.map((s) => ({ ...s }));
  },
  async getById(id) {
    await new Promise((r) => setTimeout(r, 200));
    const found = SINISTRES.find((s) => s.id === Number(id));
    if (!found) throw new Error('Sinistre introuvable');
    return { ...found };
  },
  async create(payload) {
    await new Promise((r) => setTimeout(r, 400));
    const newId = SINISTRES.length ? Math.max(...SINISTRES.map((s) => s.id)) + 1 : 1;
    const nextNum = String(newId).padStart(3, '0');
    const record = {
      id: newId,
      ref: `GRD-${nextNum}`,
      chauffeurId: payload.chauffeurId,
      chauffeur: payload.chauffeur,
      date: payload.date,
      type: payload.type,
      gravite: payload.gravite,
      lieu: payload.lieu,
      ville: payload.ville,
      statut: 'NOUVEAU',
      cout: payload.cout || 0,
      score: Math.floor(Math.random() * 80) + 20,
      suspect: false,
      lat: payload.lat || 36.8,
      lng: payload.lng || 10.2,
    };
    SINISTRES.push(record);
    return { ...record };
  },
};
