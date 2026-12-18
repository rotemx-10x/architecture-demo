// Settings from environment variables, with defaults that match docker-compose.yml.

export type AdapterName = "postgres" | "mongo" | "mock";

export const config = {
  port: Number(process.env.PORT ?? 3000),
  adapter: (process.env.ADAPTER ?? "postgres") as AdapterName, // Postgres is the default
  databaseUrl: process.env.DATABASE_URL ?? "postgres://demo:demo@localhost:5434/products_db",
  mongoUrl: process.env.MONGO_URL ?? "mongodb://localhost:27018",
};
