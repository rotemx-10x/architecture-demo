// The shape of data that flows through every layer.

/** A product as stored in a database. `id` is always a string (Postgres and Mongo use different id types). */
export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

/** What a client sends to create a product (no id yet - the database makes one). */
export interface NewProduct {
  name: string;
  price: number;
  quantity: number;
}

/** What a client sends to update a product: any subset of the fields. */
export type ProductChanges = Partial<NewProduct>;
