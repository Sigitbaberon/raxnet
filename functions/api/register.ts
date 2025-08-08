// functions/api/register.ts

import type { User } from '../../types';

// This would be a shared module or a real database in a production app.
// For now, it's an in-memory object demonstrating the concept.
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


interface Env {} // D1 bindings can be added here

// Handles POST requests to /api/register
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

    if (mockUserDatabase[email]) {
      console.error(`[API] Registration failed for ${email}: Email already in use.`);
      return new Response(JSON.stringify({ error: "An account with this email already exists." }), {
        status: 409, // 409 Conflict is appropriate here
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const newUserId = `cuid_${Date.now()}`;
    const newUser: User = {
      id: newUserId,
      email,
      name: email.split('@')[0], // Default name from email
      balance: 0.00,
    };

    mockUserDatabase[email] = {
      passwordHash: `hashed_${password}`, // Simulate hashing
      user: newUser
    };

    console.log(`[API] Registration successful for ${email}`);
    return new Response(JSON.stringify({ user: newUser }), {
      status: 201, // 201 Created is the correct status code
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (e) {
    console.error('[API] Registration error:', e);
    return new Response(JSON.stringify({ error: "An internal server error occurred." }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};