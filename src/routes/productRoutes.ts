// LAYER 1 - HTTP routes. Each route reads the request, calls the controller and sends the response.
// No business logic here.

import { Router } from "express";
import { controller } from "../container";

const router = Router();

router.get("/", async (_req, res) => {
  res.json(await controller.list());
});

router.get("/:id", async (req, res) => {
  res.json(await controller.get(req.params.id));
});

router.post("/", async (req, res) => {
  res.status(201).json(await controller.create(req.body));
});

router.put("/:id", async (req, res) => {
  res.json(await controller.update(req.params.id, req.body));
});

router.delete("/:id", async (req, res) => {
  await controller.remove(req.params.id);
  res.status(204).end();
});

export default router;
