import { defineConfig } from "drizzle-kit";
import { env } from "./src/lib/env";


export default defineConfig({
    schema: "./src/features/**/*.model.ts",
    out: "./drizzle",
    dialect: "postgresql",
    dbCredentials: {
        host: env.DB_HOST,
        port: env.DB_PORT,
        user: env.DB_USER,
        password: env.DB_PASS,
        database:env.DB_NAME,
        ssl: env.NODE_ENV !== "dev"
    },
});
