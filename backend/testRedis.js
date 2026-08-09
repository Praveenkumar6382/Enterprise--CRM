const Redis = require("ioredis");

const redis = new Redis(); // connects to localhost:6379

async function testRedis() {
  try {
    await redis.set("crm_test", "hello_redis");
    const value = await redis.get("crm_test");

    console.log("Redis Value:", value);
    console.log("✅ Redis Connected Successfully");
  } catch (err) {
    console.log("❌ Redis Error:", err);
  }
}

testRedis();