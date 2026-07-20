export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function badRequest(
  message: string,
  code = 'BAD_REQUEST',
  details?: Record<string, unknown>
): AppError {
  return new AppError(400, code, message, details);
}

export function notFound(message = 'Resource not found', code = 'NOT_FOUND'): AppError {
  return new AppError(404, code, message);
}

export function unprocessableEntity(
  message: string,
  code = 'UNPROCESSABLE_ENTITY',
  details?: Record<string, unknown>
): AppError {
  return new AppError(422, code, message, details);
}
