import { Request, Response, NextFunction } from 'express';
import { listUsers, getUserById } from '../services/user.service';

export async function listUsersHandler(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const users = await listUsers();
    res.json({ data: users });
  } catch (error) {
    next(error);
  }
}

export async function getUserByIdHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id;
    if (typeof id !== 'string') {
      res.status(400).json({
        error: { code: 'INVALID_ID', message: 'Invalid user ID' },
      });
      return;
    }
    const user = await getUserById(id);
    res.json({ data: user });
  } catch (error) {
    next(error);
  }
}
