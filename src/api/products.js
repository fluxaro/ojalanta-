import { api } from './client';

export const productsApi = {
  getAll:   (token)         => api.get('/api/vendors/products', token),
  search:   (q, token)      => api.get(`/api/vendors/products/search?q=${encodeURIComponent(q)}`, token),
  getById:  (id, token)     => api.get(`/api/vendors/products/${id}`, token),
  create:   (body, token)   => api.post('/api/vendors/products', body, token),
  update:   (id, body, token) => api.patch(`/api/vendors/products/${id}`, body, token),
  remove:   (id, token)     => api.delete(`/api/vendors/products/${id}`, token),
};
