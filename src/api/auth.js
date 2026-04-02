import { api } from './client';

export const authApi = {
  login:    (email, password)                    => api.post('/api/auth/login',    { email, password }),
  register: (name, email, password, role = 'customer') =>
    api.post('/api/auth/register', { name, email, password, role }),
  profile:  (token)                              => api.get('/api/auth/profile', token),
};
