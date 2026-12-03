import type { Response } from "express";

/**
 * Shared error response helper. Every route should use this so clients
 * always get the same error shape: { error: { code, message } }.
 */
export function sendError(
  res: Response,
  status: number,
  code: string,
  message: string
) {
  return res.status(status).json({ error: { code, message } });
}
