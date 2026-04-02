import { api } from './client';

export const vendorsApi = {
  getAll:      (token)              => api.get('/api/vendors', token),
  getById:     (id, token)          => api.get(`/api/vendors/${id}`, token),
  create:      (body, token)        => api.post('/api/vendors', body, token),
  update:      (id, body, token)    => api.patch(`/api/vendors/${id}`, body, token),
  remove:      (id, token)          => api.delete(`/api/vendors/${id}`, token),
  uploadLogo:  (id, file, token)    => uploadFile(`/api/vendors/${id}/logo`, file, token),
  uploadCover: (id, file, token)    => uploadFile(`/api/vendors/${id}/cover`, file, token),

  // Stores
  getStores:   (vendorId, token)    => api.get(`/api/vendors/${vendorId}/stores`, token),
  createStore: (vendorId, body, token) => api.post(`/api/vendors/${vendorId}/stores`, body, token),
};

async function uploadFile(path, file, token) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`https://commerce-app-mv98.onrender.com${path}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || 'Upload failed');
  return data;
}
