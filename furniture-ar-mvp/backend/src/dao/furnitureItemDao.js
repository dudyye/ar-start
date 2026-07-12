import { v4 as uuid } from "uuid";
import { readDb, writeDb } from "../utils/db.js";

export async function list() {
  return (await readDb()).furnitureItems;
}

export async function get(id) {
  return (await readDb()).furnitureItems.find((item) => item.id === id) ?? null;
}

export async function create(data) {
  const db = await readDb();
  const now = new Date().toISOString();
  const item = { id: uuid(), ...data, createdAt: now, updatedAt: now };
  db.furnitureItems.push(item);
  await writeDb(db);
  return item;
}

export async function update(id, data) {
  const db = await readDb();
  const index = db.furnitureItems.findIndex((item) => item.id === id);
  if (index < 0) return null;
  db.furnitureItems[index] = {
    ...db.furnitureItems[index],
    ...data,
    id,
    updatedAt: new Date().toISOString()
  };
  await writeDb(db);
  return db.furnitureItems[index];
}

export async function remove(id) {
  const db = await readDb();
  const index = db.furnitureItems.findIndex((item) => item.id === id);
  if (index < 0) return false;
  db.furnitureItems.splice(index, 1);
  for (const room of db.roomScenes) {
    room.furniturePlacements = room.furniturePlacements.filter(
      (placement) => placement.furnitureItemId !== id
    );
  }
  await writeDb(db);
  return true;
}
