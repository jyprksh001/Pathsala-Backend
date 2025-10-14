import express from 'express';
import { loggerMiddleware, logger } from './utils/logger.js';
import indexRouter from './routes/index.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(loggerMiddleware);

app.use('/', indexRouter);

logger.info('App initialized');

export default app;