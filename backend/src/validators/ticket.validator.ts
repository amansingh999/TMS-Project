import { z } from 'zod';

const prioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']);
const ticketStatusSchema = z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'CANCELLED']);

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(200, 'Title must be at most 200 characters'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(5000, 'Description must be at most 5000 characters'),
  priority: prioritySchema.optional().default('MEDIUM'),
  createdById: z.string().uuid('Invalid creator ID'),
  assignedToId: z.string().uuid('Invalid assignee ID').optional().nullable(),
});

export const updateTicketSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, 'Title cannot be empty')
      .max(200, 'Title must be at most 200 characters')
      .optional(),
    description: z
      .string()
      .trim()
      .min(1, 'Description cannot be empty')
      .max(5000, 'Description must be at most 5000 characters')
      .optional(),
    priority: prioritySchema.optional(),
    assignedToId: z.string().uuid('Invalid assignee ID').nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const updateTicketStatusSchema = z.object({
  status: ticketStatusSchema,
});

export const listTicketsQuerySchema = z.object({
  status: ticketStatusSchema.optional(),
  q: z.string().trim().min(1, 'Search query cannot be empty').optional(),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type UpdateTicketInput = z.infer<typeof updateTicketSchema>;
export type UpdateTicketStatusInput = z.infer<typeof updateTicketStatusSchema>;
export type ListTicketsQuery = z.infer<typeof listTicketsQuerySchema>;
