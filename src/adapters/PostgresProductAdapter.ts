import { Pool } from "pg";
import { IProductDataAdapter } from "../interfaces/IProductDataAdapter";
import { NewProduct, Product, ProductChanges } from "../interfaces/Product";

// Postgres returns NUMERIC as a string and ids as numbers, so convert to our Product shape.
function rowToProduct(row: any): Product {
  return { id: String(row.id), name: row.name, price: Number(row.price), quantity: row.quantity };
}

/** Stores products in a PostgreSQL database. */
export class PostgresProductAdapter implements IProductDataAdapter {
  readonly name = "postgres";
  private pool: Pool;

  constructor(connectionString: string) {
    this.pool = new Pool({ connectionString });
  }

  // Create the table if it doesn't exist yet.
  async connect(): Promise<void> {
    await this.pool.query(
      `CREATE TABLE IF NOT EXISTS products (
         id SERIAL PRIMARY KEY,
         name TEXT NOT NULL,
         price NUMERIC(10,2) NOT NULL,
         quantity INTEGER NOT NULL DEFAULT 0
       )`
    );
  }

  async disconnect(): Promise<void> {
    await this.pool.end();
  }

  async getAll(): Promise<Product[]> {
    const result = await this.pool.query("SELECT * FROM products ORDER BY id");
    return result.rows.map(rowToProduct);
  }

  async getById(id: string): Promise<Product | null> {
    const result = await this.pool.query("SELECT * FROM products WHERE id = $1", [id]);
    return result.rows[0] ? rowToProduct(result.rows[0]) : null;
  }

  async create(data: NewProduct): Promise<Product> {
    const result = await this.pool.query(
      "INSERT INTO products (name, price, quantity) VALUES ($1, $2, $3) RETURNING *",
      [data.name, data.price, data.quantity]
    );
    return rowToProduct(result.rows[0]);
  }

  // COALESCE keeps the old value for any field that wasn't provided.
  async update(id: string, changes: ProductChanges): Promise<Product | null> {
    const result = await this.pool.query(
      `UPDATE products
       SET name = COALESCE($1, name), price = COALESCE($2, price), quantity = COALESCE($3, quantity)
       WHERE id = $4 RETURNING *`,
      [changes.name ?? null, changes.price ?? null, changes.quantity ?? null, id]
    );
    return result.rows[0] ? rowToProduct(result.rows[0]) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.pool.query("DELETE FROM products WHERE id = $1", [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
