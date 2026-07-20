import { badRequest } from '../errors/app-error';

export function parseIdParam(param: string | string[] | undefined): string {
  if (typeof param !== 'string' || param.trim().length === 0) {
    throw badRequest('Invalid ID', 'INVALID_ID');
  }

  return param;
}
