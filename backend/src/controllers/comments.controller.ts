import { Request, Response, NextFunction } from 'express';
import { createComment, listCommentsByTicketId } from '../services/comment.service';
import { parseIdParam } from '../utils/params';

export async function listCommentsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const ticketId = parseIdParam(req.params.id);
    const comments = await listCommentsByTicketId(ticketId);
    res.json({ data: comments });
  } catch (error) {
    next(error);
  }
}

export async function createCommentHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const ticketId = parseIdParam(req.params.id);
    const comment = await createComment(ticketId, req.body);
    res.status(201).json({ data: comment });
  } catch (error) {
    next(error);
  }
}
