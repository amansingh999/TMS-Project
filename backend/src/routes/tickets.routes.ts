import { Router } from 'express';
import {
  createTicketHandler,
  getTicketByIdHandler,
  listTicketsHandler,
  updateTicketHandler,
  updateTicketStatusHandler,
} from '../controllers/tickets.controller';
import {
  createCommentHandler,
  listCommentsHandler,
} from '../controllers/comments.controller';
import { validateBody } from '../middleware/validate';
import { createCommentSchema } from '../validators/comment.validator';
import {
  createTicketSchema,
  updateTicketSchema,
  updateTicketStatusSchema,
} from '../validators/ticket.validator';

const router = Router();

router.get('/', listTicketsHandler);
router.get('/:id/comments', listCommentsHandler);
router.post('/:id/comments', validateBody(createCommentSchema), createCommentHandler);
router.get('/:id', getTicketByIdHandler);
router.post('/', validateBody(createTicketSchema), createTicketHandler);
router.patch('/:id/status', validateBody(updateTicketStatusSchema), updateTicketStatusHandler);
router.patch('/:id', validateBody(updateTicketSchema), updateTicketHandler);

export default router;
