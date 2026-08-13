/**
 * Response Utility
 * Part of Soccer Team Management API
 * 
 * Provides standardized response formatting utilities.
 * 
 * @author Harshit Tripathi <ht4065768@gmail.com>
 * @copyright Copyright (c) 2026 Harshit Tripathi
 * @license MIT
 * @repository https://github.com/Harshit-Tripathi-28/Soccer-Team-Management
 */

export function sendJSON(status: number, success: boolean, content: any) {
  return new Response(
    JSON.stringify({
      status: success,
      content,
    }),
    {
      status,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}
