import "dotenv/config";

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`❌ Missing required env var: ${name}`);
    }
    return value;
}

export const env = {
    DB_HOST: requireEnv("DB_HOST"),
    DB_PORT: Number(requireEnv("DB_PORT")),
    DB_USER: requireEnv("DB_USER"),
    DB_PASS: requireEnv("DB_PASS"),
    DB_NAME: requireEnv("DB_NAME"),
    NODE_ENV: requireEnv("NODE_ENV"),
    OPENAI_API_KEY: requireEnv("OPENAI_API_KEY")

    // OPENAI_API_KEY: requireEnv("OPENAI_API_KEY"),
    // SLACK_WEBHOOK_URL: process.env.SLACK_WEBHOOK_URL, // optional
};
