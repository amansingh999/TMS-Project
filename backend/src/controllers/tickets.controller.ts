import { Request, Response, NextFunction } from 'express';
import {
  createTicket,
  getTicketById,
  listTickets,
  updateTicket,
  updateTicketStatus,
} from '../services/ticket.service';
import { listTicketsQuerySchema } from '../validators/ticket.validator';
import { parseIdParam } from '../utils/params';

export async function listTicketsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = listTicketsQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      next(parsed.error);
      return;
    }

    const tickets = await listTickets(parsed.data);
    res.json({ data: tickets });
  } catch (error) {
    next(error);
  }
}

export async function getTicketByIdHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseIdParam(req.params.id);
    const ticket = await getTicketById(id);
    res.json({ data: ticket });
  } catch (error) {
    next(error);
  }
}

export async function createTicketHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const ticket = await createTicket(req.body);
    res.status(201).json({ data: ticket });
  } catch (error) {
    next(error);
  }
}

export async function updateTicketHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseIdParam(req.params.id);
    const ticket = await updateTicket(id, req.body);
    res.json({ data: ticket });
  } catch (error) {
    next(error);
  }
}

export async function updateTicketStatusHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseIdParam(req.params.id);
    const ticket = await updateTicketStatus(id, req.body);
    res.json({ data: ticket });
  } catch (error) {
    next(error);
  }
}
