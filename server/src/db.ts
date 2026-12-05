import mongoose from 'mongoose';

let connPromise: Promise<typeof mongoose> | null = null;

/**
 * Connect to MongoDB once and reuse the connection across Vercel serverless invocations.
 */
export async function connectDb(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri || mongoose.connection.readyState === 1) return;

  if (!connPromise) {
    connPromise = mongoose.connect(uri).catch((err) => {
      connPromise = null;
      throw err;
    });
  }

  try {
    await connPromise;
  } catch (err) {
    console.error('[MongoDB Connection Error]', err instanceof Error ? err.message : 'Unknown');
  }
}
