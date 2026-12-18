// LAYER 2 - the controller. It sits between the routes and the data adapter.
// It talks to storage ONLY through the IProductDataAdapter interface.
// It does not know about HTTP (Express) or about any database.

import { IProductController } from "../interfaces/IProductController";
import { IProductDataAdapter } from "../interfaces/IProductDataAdapter";
import { NewProduct, Product, ProductChanges } from "../interfaces/Product";

export class ProductController implements IProductController {
  constructor(private adapter: IProductDataAdapter) {}

  list(): Promise<Product[]> {
    return this.adapter.getAll();
  }

  async get(id: string): Promise<Product> {
    return (await this.adapter.getById(id))!;
  }

  create(body: unknown): Promise<Product> {
    return this.adapter.create(body as NewProduct);
  }

  async update(id: string, body: unknown): Promise<Product> {
    return (await this.adapter.update(id, body as ProductChanges))!;
  }

  async remove(id: string): Promise<void> {
    await this.adapter.delete(id);
  }
}
