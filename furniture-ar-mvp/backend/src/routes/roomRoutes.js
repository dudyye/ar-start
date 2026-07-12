import { Router } from "express";
import * as roomDao from "../dao/roomSceneDao.js";
import * as furnitureDao from "../dao/furnitureItemDao.js";
import { unsupportedKeys, validateRoom } from "../utils/validation.js";

const router = Router();
const allowed = ["name", "backgroundImageUrl", "furniturePlacements"];

async function placementsExist(placements = []) {
  for (const placement of placements) {
    if (!placement.furnitureItemId || !(await furnitureDao.get(placement.furnitureItemId))) return false;
  }
  return true;
}

router.get("/", async (_req, res) => res.json({ itemList: await roomDao.list() }));
router.get("/:id", async (req, res) => {
  const room = await roomDao.get(req.params.id);
  if (!room) return res.status(404).json({ code: "roomSceneDoesNotExist", message: "Room scene does not exist." });
  res.json(room);
});
router.post("/", async (req, res) => {
  const errors = validateRoom(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ code: "invalidDtoIn", invalidValueKeyMap: errors });
  if (!(await placementsExist(req.body.furniturePlacements))) return res.status(400).json({ code: "furnitureItemDoesNotExist", message: "Placement references a missing furniture item." });
  const warnings = unsupportedKeys(req.body, allowed);
  const clean = Object.fromEntries(allowed.filter((k) => req.body[k] !== undefined).map((k) => [k, req.body[k]]));
  const room = await roomDao.create(clean);
  res.status(201).json({ ...room, uuAppErrorMap: warnings.length ? { unsupportedKeys: { unsupportedKeyList: warnings } } : {} });
});
router.put("/:id", async (req, res) => {
  const errors = validateRoom(req.body, true);
  if (Object.keys(errors).length) return res.status(400).json({ code: "invalidDtoIn", invalidValueKeyMap: errors });
  if (req.body.furniturePlacements && !(await placementsExist(req.body.furniturePlacements))) return res.status(400).json({ code: "furnitureItemDoesNotExist", message: "Placement references a missing furniture item." });
  const clean = Object.fromEntries(allowed.filter((k) => req.body[k] !== undefined).map((k) => [k, req.body[k]]));
  const room = await roomDao.update(req.params.id, clean);
  if (!room) return res.status(404).json({ code: "roomSceneDoesNotExist", message: "Room scene does not exist." });
  res.json(room);
});
router.delete("/:id", async (req, res) => {
  const deleted = await roomDao.remove(req.params.id);
  if (!deleted) return res.status(404).json({ code: "roomSceneDoesNotExist", message: "Room scene does not exist." });
  res.json({ id: req.params.id, deleted: true });
});

export default router;
