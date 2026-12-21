import axios from 'axios';
import { CONFIG } from '@/constants/config';
import type { AuthCredentials, AuthResponse, Contact, SignupCredentials } from '@/types';

const api = axios.create({
  baseURL: CONFIG.API_URL,
  headers: { 'Content-Type': 'application/json' },
});

/** Attach JWT from localStorage on every request. */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/** On 401, clear stored auth and redirect to login. */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export async function login(credentials: AuthCredentials): Promise<AuthResponse> {
  const { data } = await api.post<{ data: AuthResponse }>('/api/v1/auth/login', credentials);
  return data.data;
}

export async function signup(credentials: SignupCredentials): Promise<AuthResponse> {
  const { data } = await api.post<{ data: AuthResponse }>('/api/v1/auth/signup', credentials);
  return data.data;
}

/** Refresh the access token using the stored refresh token. */
export async function refreshToken(token: string): Promise<AuthResponse> {
  const { data } = await api.post<{ data: AuthResponse }>('/api/v1/auth/refresh', { refreshToken: token });
  return data.data;
}

/** Logout — revoke the current device's refresh token. */
export async function logoutApi(): Promise<void> {
  await api.post('/api/v1/auth/logout');
}

export async function fetchContacts(): Promise<Contact[]> {
  const { data } = await api.get<{ data: Contact[] }>('/api/v1/contacts');
  return data.data;
}

/** Add a contact by username. Backend resolves username → account_id. */
export async function addContact(username: string): Promise<Contact> {
  const { data } = await api.post<{ data: Contact }>('/api/v1/contacts', { username });
  return data.data;
}

/** Remove a contact by id. */
export async function removeContact(contactId: string): Promise<void> {
  await api.delete(`/api/v1/contacts/${contactId}`);
}

/** Fetch own profile. */
export async function fetchProfile(): Promise<{ username: string; about: string }> {
  const { data } = await api.get<{ data: { username: string; about: string } }>('/api/v1/profile/me');
  return data.data;
}

/** Update own about field. */
export async function updateProfile(about: string): Promise<void> {
  await api.patch('/api/v1/profile/me', { about });
}

/** Block a user by username. */
export async function blockUser(username: string): Promise<void> {
  await api.post('/api/v1/blocks', { username });
}

/** Unblock a user by block id. */
export async function unblockUser(blockId: string): Promise<void> {
  await api.delete(`/api/v1/blocks/${blockId}`);
}

export default api;
