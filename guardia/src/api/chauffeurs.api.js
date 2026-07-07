import { CHAUFFEURS } from '../data/mock';

export const chauffeursApi = {
  async getAll() {
    await new Promise((r) => setTimeout(r, 300));
    return CHAUFFEURS.map((c) => ({ ...c }));
  },
  async getById(id) {
    await new Promise((r) => setTimeout(r, 200));
    const found = CHAUFFEURS.find((c) => c.id === Number(id));
    if (!found) throw new Error('Chauffeur introuvable');
    return { ...found };
  },
  async toggleActif(id) {
    await new Promise((r) => setTimeout(r, 300));
    const target = CHAUFFEURS.find((c) => c.id === Number(id));
    if (!target) throw new Error('Chauffeur introuvable');
    target.actif = !target.actif;
    return { ...target };
  },
};
