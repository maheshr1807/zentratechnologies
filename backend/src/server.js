import app from './app.js';
import { connectDB } from './config/db.js';
import env from './config/env.js';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const startServer = async () => {
  try {
    await connectDB();
    console.log('MongoDB connected successfully.');

    const server = app.listen(env.port, () => {
      console.log(
        `Zentra Technologies API running on port ${env.port} (${env.nodeEnv})`
      );
    });

    const shutdown = (signal) => {
      console.log(`Received ${signal}. Shutting down gracefully...`);
      server.close(() => {
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

