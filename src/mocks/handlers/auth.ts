import { http, delay, HttpResponse } from 'msw';
import { responseDelay } from '../randomDelay';
import { getDb, saveDb, type DbUser } from '../db';
import { createToken, toPublicUser, requireUser } from '../auth';

type LoginBody = {
  email: string;
  password: string;
};

type RegisterBody = {
  name: string;
  email: string;
  password: string;
};

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(responseDelay());

    const { email, password } = (await request.json()) as LoginBody;
    const user = getDb().users.find((dbUser) => dbUser.email === email);

    if (!user || user.password !== password) {
      return HttpResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    return HttpResponse.json({ token: createToken(user), user: toPublicUser(user) });
  }),

  http.get('/api/auth/me', async ({ request }) => {
    await delay(responseDelay());

    const result = requireUser(request);

    if (result instanceof Response) {
      return result;
    }

    return HttpResponse.json(result);
  }),

  http.post('/api/auth/register', async ({ request }) => {
    await delay(responseDelay());

    const { name, email, password } = (await request.json()) as RegisterBody;
    const userExist = getDb().users.find((dbUser) => dbUser.email === email);

    if (userExist) {
      return HttpResponse.json({ message: 'User already exists' }, { status: 409 });
    }

    const newUser: DbUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
      role: 'user',
    };

    getDb().users.push(newUser);
    saveDb();

    return HttpResponse.json(
      { token: createToken(newUser), user: toPublicUser(newUser) },
      { status: 201 },
    );
  }),

  http.post('api/auth/logout', async () => {
    await delay(responseDelay());

    return new HttpResponse(null, { status: 204 });
  }),
];
