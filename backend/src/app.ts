import cors from 'cors';
import express from 'express';
import { errorMiddleware } from './middlewares/error.middleware';
import { apiRouter } from './routes';

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use('/api', apiRouter);
  app.use(errorMiddleware);

  return app;
};
