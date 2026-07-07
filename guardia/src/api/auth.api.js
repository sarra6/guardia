import { MOCK_CREDENTIALS } from '../data/mock';

export const authApi = {
  async login(email, password) {
    await new Promise((r) => setTimeout(r, 500));
    const found = MOCK_CREDENTIALS.find(
      (c) => c.email === email && c.password === password
    );
    if (!found) {
      const err = new Error('Identifiants incorrects');
      err.status = 401;
      throw err;
    }
    return {
      id: found.email,
      email: found.email,
      prenom: found.prenom,
      nom: found.nom,
      role: found.role,
    };
  },
};
