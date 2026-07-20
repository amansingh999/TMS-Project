import { apiFetch } from './client';
import { User } from '../types';

export function listUsers() {
  return apiFetch<User[]>('/users');
}
