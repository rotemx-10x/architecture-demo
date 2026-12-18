import { MongoClient, ObjectId, WithId } from "mongodb";
import { IProductDataAdapter } from "../interfaces/IProductDataAdapter";
import { NewProduct, Product, ProductChanges } from "../interfaces/Product";

// How a product looks inside MongoDB (Mongo adds the _id for us).
interface ProductDocument {
  name: string;
  price: number;
  quantity: number;
}

// Turn a Mongo document into the plain Product the rest of the app uses.
function toProduct(doc: WithId<ProductDocument>): Product {
  return { id: doc._id.toHexString(), name: doc.name, price: doc.price, quantity: doc.quantity };
}

/** Stores products in a MongoDB collection called "products". */
export class MongoProductAdapter implements IProductDataAdapter {
  readonly name = "mongo";
  private client: MongoClient;
  private products;

  constructor(uri: string, dbName = "products_db") {
    // ignoreUndefined: fields we leave out of an update are skipped instead of saved as null.
    this.client = new MongoClient(uri, { ignoreUndefined: true });
    this.products = this.client.db(dbName).collection<ProductDocument>("products");
  }

  async connect(): Promise<void> {
    await this.client.connect();
  }

  async disconnect(): Promise<void> {
    await this.client.close();
  }

  async getAll(): Promise<Product[]> {
    const docs = await this.products.find().sort({ _id: 1 }).toArray();
    return docs.map(toProduct);
  }

  async getById(id: string): Promise<Product | null> {
    const doc = await this.products.findOne({ _id: new ObjectId(id) });
    return doc ? toProduct(doc) : null;
  }

  async create(data: NewProduct): Promise<Product> {
    const { name, price, quantity } = data;
    const result = await this.products.insertOne({ name, price, quantity });
    return { id: result.insertedId.toHexString(), name, price, quantity };
  }

  async update(id: string, changes: ProductChanges): Promise<Product | null> {
    const { name, price, quantity } = changes;
    const doc = await this.products.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { name, price, quantity } },
      { returnDocument: "after" }
    );
    return doc ? toProduct(doc) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.products.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }
}
