import { api } from './client';

export const categoriesApi = {
  getAll:  (token) => api.get('/api/categories', token),
  getById: (id, token) => api.get(`/api/categories/${id}`, token),
};
