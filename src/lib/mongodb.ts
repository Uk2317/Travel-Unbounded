/**
 * mongodb.ts
 *
 * MongoDB connection helper with connection caching.
 *
 * In development, Next.js hot-reloads can create a new connection on every
 * file change, quickly exhausting the Atlas free-tier connection limit.
 * This module caches the connection on the global object so it survives
 * hot-reloads while still creating fresh connections in production.
 *
 * Usage:  await connectDB();
 * Requires: MONGODB_URI environment variable
 */
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };
if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Establishes a connection to MongoDB, reusing existing connections
 * in development to avoid exhausting the connection pool.
 *
 * Requires MONGODB_URI environment variable to be set.
 */
export async function connectDB(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI environment variable is not defined. " +
        "Please set it in .env.local (see .env.example)."
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectDB;
