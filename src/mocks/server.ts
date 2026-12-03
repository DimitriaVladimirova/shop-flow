import { catalogHandlers } from './handlers/catalog';
import { setupServer } from 'msw/node';

export const server = setupServer(...catalogHandlers);
