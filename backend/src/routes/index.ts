import { Router } from 'express';
import usersRoutes from './users.routes';
import ticketsRoutes from './tickets.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.use('/users', usersRoutes);
router.use('/tickets', ticketsRoutes);

export default router;
