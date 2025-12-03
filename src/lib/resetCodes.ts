

import { Redis } from "@upstash/redis";


export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!
});


export const resetCodes = {

  async set(
  userId: string,
  data: {code: string;email: string;expiresAt: number;})
  : Promise<void> {
    const key = `reset:${userId}`;
    const ttl = 10 * 60;
    await redis.setex(key, ttl, JSON.stringify(data));
  },


  async get(
  userId: string)
  : Promise<{code: string;email: string;expiresAt: number;} | null> {
    const key = `reset:${userId}`;
    const data = await redis.get(key);
    if (!data) return null;

    if (typeof data === "object" && data !== null) {

      const maybe = data as {
        code?: unknown;
        email?: unknown;
        expiresAt?: unknown;
      };
      if (
      typeof maybe.code === "string" &&
      typeof maybe.email === "string" &&
      typeof maybe.expiresAt === "number")
      {
        return {
          code: maybe.code,
          email: maybe.email,
          expiresAt: maybe.expiresAt
        };
      }
      console.warn(
        "Reset code object has unexpected shape; treating as null",
        maybe
      );
      return null;
    }
    if (typeof data === "string") {
      try {
        return JSON.parse(data);
      } catch (e) {
        console.warn(
          "Failed to parse reset code value; deleting corrupt key",
          key,
          data,
          e
        );
        await redis.del(key);
        return null;
      }
    }
    console.warn(
      "Reset code value unexpected type; deleting key",
      key,
      typeof data
    );
    await redis.del(key);
    return null;
  },


  async delete(userId: string): Promise<void> {
    const key = `reset:${userId}`;
    await redis.del(key);
  },


  async has(userId: string): Promise<boolean> {
    const key = `reset:${userId}`;
    const exists = await redis.exists(key);
    return exists === 1;
  }
};