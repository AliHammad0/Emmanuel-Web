
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load backend/.env
const envPath = path.resolve(__dirname, "../.env");

const result = dotenv.config({ path: envPath });

console.log("ENV PATH:", envPath);
console.log("ENV LOADED:", !result.error);
console.log("MONGO LOADED:", Boolean(process.env.MONGO));

export const PORT = process.env.PORT || 8080;

export const MONGO = process.env.MONGO;

export const SECRET_KEY = process.env.SECRET_KEY;
export const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY;

export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

export const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

export const JWT_SECRET = process.env.JWT_SECRET;

export const ADMIN_NAME = process.env.ADMIN_NAME;
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export const EMAIL_USER = process.env.EMAIL_USER;
export const EMAIL_PASS = process.env.EMAIL_PASS;

export const CLIENT_URL = process.env.CLIENT_URL;
