import { apiFetch } from './client';
import { Comment, CreateCommentPayload } from '../types';

export function listComments(ticketId: string) {
  return apiFetch<Comment[]>(`/tickets/${ticketId}/comments`);
}

export function createComment(ticketId: string, payload: CreateCommentPayload) {
  return apiFetch<Comment>(`/tickets/${ticketId}/comments`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
