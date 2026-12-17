// Simple in-memory login module

export interface User {
  username: string;
  password: string;
}

export interface LoginResult {
  success: boolean;
  message: string;
  token?: string;
}

const users: User[] = [
  { username: "alice", password: "alice123" },
  { username: "bob", password: "bob456" },
];

const MAX_ATTEMPTS = 3;
const failedAttempts: Record<string, number> = {};

function generateToken(username: string): string {
  return Buffer.from(`${username}:${Date.now()}`).toString("base64");
}

function validateInput(username: string, password: string): string | null {
  if (!username || !username.trim()) {
    return "Username is required";
  }
  if (!password) {
    return "Password is required";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }
  return null;
}

export function login(username: string, password: string): LoginResult {
  const error = validateInput(username, password);
  if (error) {
    return { success: false, message: error };
  }

  if ((failedAttempts[username] ?? 0) >= MAX_ATTEMPTS) {
    return { success: false, message: "Account locked. Too many failed attempts" };
  }

  const user = users.find((u) => u.username === username);
  if (!user || user.password !== password) {
    failedAttempts[username] = (failedAttempts[username] ?? 0) + 1;
    return { success: false, message: "Invalid username or password" };
  }

  failedAttempts[username] = 0;
  return { success: true, message: "Login successful", token: generateToken(username) };
}

export function resetAttempts(username: string): void {
  delete failedAttempts[username];
}
