import { NewProduct, Product, ProductChanges } from "./Product";

/**
 * LAYER 3 contract: how the controller talks to "some storage".
 * Postgres, Mongo and the mock all implement this, so they are interchangeable.
 */
export interface IProductDataAdapter {
  /** A human-readable name, e.g. "postgres". Shown in the UI. */
  readonly name: string;

  /** Open the connection (and create the table/collection if needed). */
  connect(): Promise<void>;
  /** Close the connection. */
  disconnect(): Promise<void>;

  getAll(): Promise<Product[]>;
  /** Returns null when no product has this id. */
  getById(id: string): Promise<Product | null>;
  create(data: NewProduct): Promise<Product>;
  /** Returns the updated product, or null when no product has this id. */
  update(id: string, changes: ProductChanges): Promise<Product | null>;
  /** Returns true if a product was deleted, false if the id didn't exist. */
  delete(id: string): Promise<boolean>;
}
