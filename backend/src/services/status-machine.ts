import { TicketStatus } from '@prisma/client';
import { unprocessableEntity } from '../errors/app-error';

const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['RESOLVED', 'CANCELLED'],
  RESOLVED: ['CLOSED'],
  CLOSED: [],
  CANCELLED: [],
};

export function canTransition(from: TicketStatus, to: TicketStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function getAllowedTransitions(from: TicketStatus): TicketStatus[] {
  return [...ALLOWED_TRANSITIONS[from]];
}

export function assertValidTransition(from: TicketStatus, to: TicketStatus): void {
  if (!canTransition(from, to)) {
    throw unprocessableEntity(
      `Cannot transition from ${from} to ${to}`,
      'INVALID_STATUS_TRANSITION',
      { from, to }
    );
  }
}
