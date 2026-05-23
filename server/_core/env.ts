export const ENV = {
  dbUrl: process.env.DATABASE_URL ?? "",
  redisUrl: process.env.REDIS_URL ?? "",
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
};
