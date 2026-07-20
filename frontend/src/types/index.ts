export type Role = 'ADMIN' | 'AGENT' | 'USER';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'CANCELLED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: TicketStatus;
  assignedToId: string | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  createdBy: User;
  assignedTo: User | null;
}

export interface CreateTicketPayload {
  title: string;
  description: string;
  priority: Priority;
  createdById: string;
  assignedToId?: string | null;
}

export interface UpdateTicketPayload {
  title?: string;
  description?: string;
  priority?: Priority;
  assignedToId?: string | null;
}

export interface UpdateTicketStatusPayload {
  status: TicketStatus;
}

export interface Comment {
  id: string;
  ticketId: string;
  message: string;
  createdById: string;
  createdAt: string;
  createdBy: User;
}

export interface CreateCommentPayload {
  message: string;
  createdById: string;
}

export interface ListTicketsFilters {
  status?: TicketStatus;
  q?: string;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
