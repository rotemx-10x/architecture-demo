import { IProductDataAdapter } from "../interfaces/IProductDataAdapter";
import { NewProduct, Product, ProductChanges } from "../interfaces/Product";

/** Keeps products in memory. No database needed - great for demos and tests. */
export class MockProductAdapter implements IProductDataAdapter {
  readonly name = "mock";

  // Starting data.
  private products: Product[] = [
    { id: "1", name: "Laptop", price: 1299.99, quantity: 10 },
    { id: "2", name: "Keyboard", price: 79.5, quantity: 40 },
    { id: "3", name: "Mouse", price: 24.99, quantity: 75 },
    { id: "4", name: "Monitor", price: 329, quantity: 18 },
  ];
  private nextId = 5;

  // Nothing to connect to.
  async connect(): Promise<void> {}
  async disconnect(): Promise<void> {}

  async getAll(): Promise<Product[]> {
    return this.products.map((p) => ({ ...p })); // copies, not the originals
  }

  async getById(id: string): Promise<Product | null> {
    const found = this.products.find((p) => p.id === id);
    return found ? { ...found } : null;
  }

  async create(data: NewProduct): Promise<Product> {
    const product: Product = {
      id: String(this.nextId++),
      name: data.name,
      price: data.price,
      quantity: data.quantity,
    };
    this.products.push(product);
    return { ...product };
  }

  async update(id: string, changes: ProductChanges): Promise<Product | null> {
    const found = this.products.find((p) => p.id === id);
    if (!found) return null;
    if (changes.name !== undefined) found.name = changes.name;
    if (changes.price !== undefined) found.price = changes.price;
    if (changes.quantity !== undefined) found.quantity = changes.quantity;
    return { ...found };
  }

  async delete(id: string): Promise<boolean> {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return false;
    this.products.splice(index, 1);
    return true;
  }
}
