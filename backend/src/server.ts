import express from 'express';

import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import correlator from 'express-correlation-id';

import app from './app';
import { buildContainer } from './container';
import { errorHandler } from './middlewares/errorHandler';
import { env } from './env';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth';

async function bootstrap(): Promise<void> {
  // Global Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),);
  app.use(helmet());
  app.use(compression());
  app.use(correlator());

  const server = app.listen(env.application.port, () => {
    console.log(`Server running on ${env.application.port}`);
  });

  process.on('SIGTERM', () => {
    void (async () => {
      console.log('SIGTERM signal received: closing HTTP server');

      server.close(() => {
        console.log('HTTP server closed');
      });
    })();
  });

  const container = buildContainer();

  // Default Healthcheck
  app.get('/health/liveness', (_, res) => {
    res.status(200).json({
      status: 'UP',
    });
  });

  // BetterAuth Routes
  app.all('/api/auth/{*any}', toNodeHandler(auth));

  // Custom Middlewares
  app.use(errorHandler);
}

bootstrap().catch(console.error);