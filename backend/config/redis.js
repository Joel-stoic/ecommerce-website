import Redis from "ioredis";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Recreate __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load .env file
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// ✅ Connect to Redis
export const redis = new Redis(process.env.REDIS_URL);

