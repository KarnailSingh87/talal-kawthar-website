import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';

const app = createApp();
const port = Number(process.env.PORT) || 5000;

async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri || mongoose.connection.readyState === 1) return;
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('[MongoDB Connection Error]', err instanceof Error ? err.message : 'Unknown');
  }
}

void connectDb();

if (process.env.VERCEL !== '1') {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

export default app;
