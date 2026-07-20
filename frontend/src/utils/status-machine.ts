import { TicketStatus } from '../types';

const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['RESOLVED', 'CANCELLED'],
  RESOLVED: ['CLOSED'],
  CLOSED: [],
  CANCELLED: [],
};

export const STATUS_LABELS: Record<TicketStatus, string> = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
  CANCELLED: 'Cancelled',
};

export function getAllowedTransitions(from: TicketStatus): TicketStatus[] {
  return [...ALLOWED_TRANSITIONS[from]];
}

export function isTerminalStatus(status: TicketStatus): boolean {
  return ALLOWED_TRANSITIONS[status].length === 0;
}
