// functions/api/login.ts

import type { User } from '../../types';

// In a real app, you would import this from a shared module or fetch from a real database.
// This is our temporary in-memory "database".
const mockUserDatabase: { [email: string]: { passwordHash: string; user: User } } = {
  "user@raxnet.com": {
    passwordHash: "hashed_password_123",
    user: {
      id: "cuid_12345",
      email: "user@raxnet.com",
      name: "Raxnet User",
      balance: 15.50,
    }
  }
};

interface Env {} // You can add D1 bindings here later, e.g., { DB: D1Database }

// Handles POST requests to /api/login
export const onRequestPost = async (context: { request: Request; env: Env; }): Promise<Response> => {
  try {
    const { request } = context;
    const { email, password } = await request.json() as { email?: string; password?: string };

    if (!email || !password) {
      return new Response(JSON.stringify({ error: "Email and password are required." }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const dbEntry = mockUserDatabase[email];
    
    // NOTE: We are not checking the password hash for simplicity in this example.
    // A real backend must compare a hash of the provided password with the stored hash.
    if (dbEntry) {
      console.log(`[API] Login successful for ${email}`);
      return new Response(JSON.stringify({ user: dbEntry.user }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } else {
      console.error(`[API] Login failed for ${email}: User not found.`);
      return new Response(JSON.stringify({ error: "Invalid email or password." }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch (e) {
    console.error('[API] Login error:', e);
    return new Response(JSON.stringify({ error: "An internal server error occurred." }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
    });
  }
};