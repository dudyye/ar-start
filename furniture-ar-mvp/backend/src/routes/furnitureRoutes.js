import { Router } from "express";
import * as dao from "../dao/furnitureItemDao.js";
import { unsupportedKeys, validateFurniture } from "../utils/validation.js";

const router = Router();
const allowed = ["name", "category", "imageUrl", "widthCm", "heightCm", "depthCm", "color", "price"];

router.get("/", async (_req, res) => res.json({ itemList: await dao.list() }));
router.get("/:id", async (req, res) => {
  const item = await dao.get(req.params.id);
  if (!item) return res.status(404).json({ code: "furnitureItemDoesNotExist", message: "Furniture item does not exist." });
  res.json(item);
});
router.post("/", async (req, res) => {
  const errors = validateFurniture(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ code: "invalidDtoIn", invalidValueKeyMap: errors });
  const warnings = unsupportedKeys(req.body, allowed);
  const clean = Object.fromEntries(allowed.filter((k) => req.body[k] !== undefined).map((k) => [k, req.body[k]]));
  const item = await dao.create(clean);
  res.status(201).json({ ...item, uuAppErrorMap: warnings.length ? { unsupportedKeys: { unsupportedKeyList: warnings } } : {} });
});
router.put("/:id", async (req, res) => {
  const errors = validateFurniture(req.body, true);
  if (Object.keys(errors).length) return res.status(400).json({ code: "invalidDtoIn", invalidValueKeyMap: errors });
  const clean = Object.fromEntries(allowed.filter((k) => req.body[k] !== undefined).map((k) => [k, req.body[k]]));
  const item = await dao.update(req.params.id, clean);
  if (!item) return res.status(404).json({ code: "furnitureItemDoesNotExist", message: "Furniture item does not exist." });
  res.json(item);
});
router.delete("/:id", async (req, res) => {
  const deleted = await dao.remove(req.params.id);
  if (!deleted) return res.status(404).json({ code: "furnitureItemDoesNotExist", message: "Furniture item does not exist." });
  res.json({ id: req.params.id, deleted: true });
});

export default router;
