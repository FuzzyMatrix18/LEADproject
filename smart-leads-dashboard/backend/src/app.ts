import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js'; // Notice the mandatory .js extension
import leadRoutes from './routes/lead.routes.js'; // Notice the mandatory .js extension

// Load environment configurations from your .env target
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Establish Database Connection Engine
connectDB();

// 2. Global Middleware Stack
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000', // Adjust to match your frontend port later
  credentials: true
}));
app.use(express.json()); // Built-in parsing payload layer

// 3. Application Domain API Interfaces
app.use('/api/leads', leadRoutes);

// Simple Health Check Endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// 4. Centralized Global Error Handling Middleware (Mandatory Assignment Specification)
// This pattern prevents server crashes and ensures your errors maintain a consistent JSON schema
app.use((err: any, _req: Request, res: Response, _next: NextFunction): void => {
  console.error('💥 Unhandled Core Execution Exception:', err);

  const statusCode = err.statusCode || 500;
  const statusMessage = err.message || 'An unexpected internal processing loop anomaly occurred.';

  res.status(statusCode).json({
    status: 'error',
    message: statusMessage,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) // Only expose stack traces during local debugging
  });
});

// 5. Initialize Server Listener
app.listen(PORT, () => {
  console.log(`📡 Clean-Architecture Core listening on: http://localhost:${PORT}`);
});

export default app;