import type { User } from '../types';

/**
 * Makes a real API call to the integrated backend to log a user in.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the User object on success.
 */
export const login = async (email: string, password?: string): Promise<User> => {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Login failed.');
  }
  
  // Store user data in sessionStorage to persist login across page reloads in the same session
  sessionStorage.setItem('raxnet_user', JSON.stringify(data.user));
  
  return data.user;
};

/**
 * Makes a real API call to the integrated backend to register a new user.
 * @param email - The new user's email.
 * @param password - The new user's password.
 * @returns A promise that resolves with the new User object.
 */
export const register = async (email: string, password?: string): Promise<User> => {
    const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Registration failed.');
    }
    return data.user;
};


/**
 * Retrieves the current user from sessionStorage.
 * This simulates having a persistent session within the browser tab.
 */
export const getCurrentUser = (): Promise<User> => {
    return new Promise((resolve, reject) => {
        const userJson = sessionStorage.getItem('raxnet_user');
        if (userJson) {
            resolve(JSON.parse(userJson));
        } else {
            reject(new Error("No user logged in."));
        }
    });
};

/**
 * Logs the user out by clearing sessionStorage.
 */
export const logout = (): Promise<void> => {
    return new Promise((resolve) => {
        sessionStorage.removeItem('raxnet_user');
        resolve();
    });
};
