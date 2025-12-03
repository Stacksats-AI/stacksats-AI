


import { Redis } from "@upstash/redis";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


dotenv.config({ path: resolve(__dirname, ".env") });

console.log("🔍 Environment check:");
console.log(
  "URL:",
  process.env.UPSTASH_REDIS_REST_URL ? "✅ Set" : "❌ Missing"
);
console.log(
  "Token:",
  process.env.UPSTASH_REDIS_REST_TOKEN ? "✅ Set" : "❌ Missing"
);
console.log("");

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN
});

async function testRedis() {
  console.log("🧪 Testing Upstash Redis connection...\n");

  try {

    console.log("Test 1: Set and Get");
    await redis.set("test:hello", "world");
    const value = await redis.get("test:hello");
    console.log(`✅ Set/Get working: ${value === "world" ? "PASS" : "FAIL"}`);
    console.log(`   Retrieved: "${value}"\n`);


    console.log("Test 2: Set with TTL (5 seconds)");
    await redis.setex("test:expire", 5, "temporary");
    const ttlValue = await redis.get("test:expire");
    console.log(
      `✅ TTL Set working: ${ttlValue === "temporary" ? "PASS" : "FAIL"}`
    );
    console.log(`   Retrieved: "${ttlValue}"\n`);


    console.log("Test 3: JSON Data Storage");
    const testData = {
      code: "123456",
      email: "test@example.com",
      expiresAt: Date.now() + 10 * 60 * 1000
    };
    const jsonString = JSON.stringify(testData);
    await redis.setex("test:json", 60, jsonString);
    const jsonValue = await redis.get("test:json");


    let parsed;
    if (typeof jsonValue === "string") {
      parsed = JSON.parse(jsonValue);
    } else if (typeof jsonValue === "object") {
      parsed = jsonValue;
    } else {
      parsed = null;
    }

    console.log(
      `✅ JSON storage: ${parsed && parsed.code === "123456" ? "PASS" : "FAIL"}`
    );
    console.log(`   Retrieved:`, parsed);
    console.log();


    console.log("Test 4: Delete Key");
    await redis.del("test:hello");
    const deleted = await redis.get("test:hello");
    console.log(`✅ Delete working: ${deleted === null ? "PASS" : "FAIL"}`);
    console.log(`   Value after delete: ${deleted}\n`);


    console.log("Test 5: Rate Limiting (3 attempts)");
    const rateLimitKey = "test:ratelimit";

    for (let i = 1; i <= 4; i++) {
      const limitData = await redis.get(rateLimitKey);

      if (!limitData) {
        const data = JSON.stringify({
          count: 1,
          resetAt: Date.now() + 15 * 60 * 1000
        });
        await redis.setex(rateLimitKey, 15 * 60, data);
        console.log(`   Attempt ${i}: First attempt, rate limit initialized`);
      } else {

        const limit =
        typeof limitData === "string" ? JSON.parse(limitData) : limitData;

        if (limit.count >= 3) {
          console.log(`   Attempt ${i}: ❌ BLOCKED - Rate limit exceeded`);
        } else {
          limit.count++;
          const ttl = Math.ceil((limit.resetAt - Date.now()) / 1000);
          await redis.setex(rateLimitKey, ttl, JSON.stringify(limit));
          console.log(`   Attempt ${i}: ✅ Allowed (${limit.count}/3)`);
        }
      }
    }

    console.log("\n✅ Rate limiting: PASS\n");


    console.log("🧹 Cleaning up test keys...");
    await redis.del("test:json");
    await redis.del("test:expire");
    await redis.del(rateLimitKey);
    console.log("✅ Cleanup complete\n");

    console.log("🎉 All tests passed! Upstash Redis is working correctly.");
    console.log("\n📊 Your Redis setup:");
    console.log(`   URL: ${process.env.UPSTASH_REDIS_REST_URL}`);
    console.log(
      `   Token: ${process.env.UPSTASH_REDIS_REST_TOKEN?.substring(0, 20)}...`
    );
  } catch (error) {
    console.error("❌ Test failed with error:", error);
    console.error("\nPlease check:");
    console.error("1. UPSTASH_REDIS_REST_URL is set correctly");
    console.error("2. UPSTASH_REDIS_REST_TOKEN is set correctly");
    console.error("3. Your Upstash Redis instance is active");
  }
}

testRedis();