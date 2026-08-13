/**
 * Request Utility
 * Part of Soccer Team Management API
 * 
 * Provides request handling and conversion utilities.
 * 
 * @author Harshit Tripathi <ht4065768@gmail.com>
 * @copyright Copyright (c) 2026 Harshit Tripathi
 * @license MIT
 * @repository https://github.com/Harshit-Tripathi-28/Soccer-Team-Management
 */

import type { Request as ExpressRequest } from 'express';

export function convertToWebRequest(req: ExpressRequest): globalThis.Request {
  const url = new URL(req.protocol + '://' + req.get('host') + req.originalUrl);
  
  return new Request(url.toString(), {
    method: req.method,
    headers: new Headers(req.headers as any),
    body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : null
  });
} 