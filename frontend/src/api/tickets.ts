import { apiFetch } from './client';
import {
  CreateTicketPayload,
  ListTicketsFilters,
  Ticket,
  UpdateTicketPayload,
  UpdateTicketStatusPayload,
} from '../types';

export function listTickets(filters: ListTicketsFilters = {}) {
  const searchParams = new URLSearchParams();
  if (filters.status) {
    searchParams.set('status', filters.status);
  }
  if (filters.q) {
    searchParams.set('q', filters.q);
  }

  const query = searchParams.toString();
  return apiFetch<Ticket[]>(`/tickets${query ? `?${query}` : ''}`);
}

export function getTicket(id: string) {
  return apiFetch<Ticket>(`/tickets/${id}`);
}

export function createTicket(payload: CreateTicketPayload) {
  return apiFetch<Ticket>('/tickets', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateTicket(id: string, payload: UpdateTicketPayload) {
  return apiFetch<Ticket>(`/tickets/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function updateTicketStatus(id: string, payload: UpdateTicketStatusPayload) {
  return apiFetch<Ticket>(`/tickets/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}
