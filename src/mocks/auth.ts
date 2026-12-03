import type { User, Role } from '../shared/types/auth';
import { getDb, type DbUser } from './db';
import { HttpResponse } from 'msw';

// REMINDER!!!
// Mock only: base64 is NOT encryption. Anyone can decode this token,
// change the role and encode it again. Real servers use signed tokens (JWT).

const TOKEN_LIFETIME_MS = 60 * 60 * 1000;

type TokenPayload = {
  userId: string;
  role: Role;
  exp: number;
};

export function createToken(user: User): string {
  const payload: TokenPayload = {
    userId: user.id,
    role: user.role,
    exp: Date.now() + TOKEN_LIFETIME_MS,
  };

  return btoa(JSON.stringify(payload));
}

export function readToken(token: string): TokenPayload | null {
  try {
    const payload = JSON.parse(atob(token)) as TokenPayload;

    if (typeof payload.exp !== 'number') {
      return null;
    }

    if (payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function unauthorized() {
  return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
}

export function toPublicUser(user: DbUser): User {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

export function requireUser(request: Request): User | Response {
  const header = request.headers.get('Authorization');

  if (!header || !header.startsWith('Bearer ')) {
    return unauthorized();
  }

  const token = header.slice('Bearer '.length);
  const payload = readToken(token);

  if (!payload) {
    return unauthorized();
  }

  const user = getDb().users.find((dbUser) => dbUser.id === payload.userId);

  if (!user) {
    return unauthorized();
  }
  return toPublicUser(user);
}

function forbidden() {
  return HttpResponse.json({ message: 'Forbidden' }, { status: 403 });
}

export function requireAdmin(request: Request): User | Response {
  const result = requireUser(request);

  if (result instanceof Response) {
    return result;
  }

  if (result.role !== 'admin') {
    return forbidden();
  }

  return result;
}
