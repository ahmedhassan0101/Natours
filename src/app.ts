// src\app.ts
import express, { Request, Response, NextFunction } from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import tourRouter from './routes/tourRoutes.js';
import userRouter from './routes/userRoutes.js';
import { CustomRequest } from './types.js';

// ESM __dirname alternative
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize express app
const app = express();

// ============================================
// Middleware
// ============================================

// Development logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Body parser
app.use(express.json());

// Serving static files
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware - logging
app.use((_req: Request, _res: Response, next: NextFunction) => {
  console.log('Hello from the middleware 😎');
  next();
});

// Custom middleware - add request time

// app.use((req: { requestTime: string }, res: any, next: () => void) => {
  app.use((req: CustomRequest, _res: Response, next: NextFunction) => {
  req.requestTime = new Date().toISOString();
  next();
});

// ============================================
// Routes
// ============================================

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

// ============================================
// Error handling for undefined routes
// ============================================

app.all('*', (req: Request, res: Response) => {
  res.status(404).json({
    status: 'fail',
    message: `Can't find ${req.originalUrl} on this server!`
  });
});

// Export app for server.ts
export default app;