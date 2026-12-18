// Starts the web server and mounts the routes.
//   routes -> ProductController -> data adapter -> database  (wired together in container.ts)

import path from "path";
import express from "express";
import { config } from "./config";
import { adapter } from "./container";
import productRoutes from "./routes/productRoutes";

async function main() {
  await adapter.connect();

  const app = express();
  app.use(express.json());
  app.use(express.static(path.resolve(__dirname, "..", "public")));

  app.get("/api/info", (_req, res) => {
    res.json({ adapter: adapter.name });
  });
  app.use("/api/products", productRoutes);

  app.listen(config.port, () => {
    console.log(`Server on http://localhost:${config.port} using ${adapter.name} adapter`);
  });
}

main();
