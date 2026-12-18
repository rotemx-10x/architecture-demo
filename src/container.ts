// Wires the layers together: data adapter -> controller.
// The routes only ever see the controller through the IProductController interface.

import { createAdapter } from "./adapterFactory";
import { ProductController } from "./controllers/ProductController";
import { IProductController } from "./interfaces/IProductController";

export const adapter = createAdapter();
export const controller: IProductController = new ProductController(adapter);
