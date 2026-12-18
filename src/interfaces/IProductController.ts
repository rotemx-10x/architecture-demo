import { NewProduct, Product, ProductChanges } from "./Product";

/**
 * LAYER 2 contract: how the route handlers talk to the business logic.
 * The controller knows nothing about HTTP or databases.
 */
export interface IProductController {
  list(): Promise<Product[]>;
  get(id: string): Promise<Product>;
  create(body: unknown): Promise<Product>;
  update(id: string, body: unknown): Promise<Product>;
  remove(id: string): Promise<void>;
}

export type { NewProduct, ProductChanges };
