// Picks WHICH data adapter to use. Everything else only sees the IProductDataAdapter interface.

import { config } from "./config";
import { IProductDataAdapter } from "./interfaces/IProductDataAdapter";
import { PostgresProductAdapter } from "./adapters/PostgresProductAdapter";
import { MongoProductAdapter } from "./adapters/MongoProductAdapter";
import { MockProductAdapter } from "./adapters/MockProductAdapter";

export function createAdapter(): IProductDataAdapter {
  switch (config.adapter) {
    case "postgres":
      return new PostgresProductAdapter(config.databaseUrl);
    case "mongo":
      return new MongoProductAdapter(config.mongoUrl);
    case "mock":
      return new MockProductAdapter();
  }
}
