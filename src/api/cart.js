import { api } from './client';

export const cartApi = {
  create:  (body, token)        => api.post('/api/carts', body, token),
  getAll:  (token)              => api.get('/api/carts', token),
  getById: (id, token)          => api.get(`/api/carts/${id}`, token),
  update:  (id, body, token)    => api.patch(`/api/carts/${id}`, body, token),
  remove:  (id, token)          => api.delete(`/api/carts/${id}`, token),
};
