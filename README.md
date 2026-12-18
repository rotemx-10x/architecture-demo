# Architecture Demo

A tiny product CRUD app that shows **layers talking through interfaces**.

```
Browser (public/index.html + frontend/app.ts)
   │  HTTP
Route handlers      src/routes/productRoutes.ts
   │  IProductController
ProductController   src/controllers/ProductController.ts   (sits between routes and adapter)
   │  IProductDataAdapter
Data adapter        src/adapters/  Postgres (default) | Mongo | Mock
   │
Database            Docker: Postgres / Mongo
```

The interfaces live in `src/interfaces/`. `src/server.ts` is the only place that wires the pieces together.

## Run it

```bash
npm install
npm run db:up        # starts Postgres (host port 5434) and Mongo (host port 27018) in Docker
npm run dev          # http://localhost:3000  — Postgres adapter by default
```

Switch adapter with an env var — nothing else changes:

```bash
ADAPTER=mongo npm run dev
ADAPTER=mock  npm run dev     # in-memory sample products, no database needed
```

`npm run db:down` stops the containers (data is kept in Docker volumes).

## API

| Method | Path                | Result                                   |
| ------ | ------------------- | ---------------------------------------- |
| GET    | /api/products       | 200 list                                 |
| GET    | /api/products/:id   | 200 product                              |
| POST   | /api/products       | 201 product `{name,price,quantity}`      |
| PUT    | /api/products/:id   | 200 product (any subset of fields)       |
| DELETE | /api/products/:id   | 204                                      |
| GET    | /api/info           | `{ "adapter": "postgres" }`              |
