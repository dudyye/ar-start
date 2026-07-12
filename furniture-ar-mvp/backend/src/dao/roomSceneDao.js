import { v4 as uuid } from "uuid";
import { readDb, writeDb } from "../utils/db.js";

export async function list() {
  return (await readDb()).roomScenes;
}

export async function get(id) {
  return (await readDb()).roomScenes.find((room) => room.id === id) ?? null;
}

export async function create(data) {
  const db = await readDb();
  const now = new Date().toISOString();
  const room = {
    id: uuid(),
    name: data.name,
    backgroundImageUrl: data.backgroundImageUrl ?? "",
    furniturePlacements: data.furniturePlacements ?? [],
    createdAt: now,
    updatedAt: now
  };
  db.roomScenes.push(room);
  await writeDb(db);
  return room;
}

export async function update(id, data) {
  const db = await readDb();
  const index = db.roomScenes.findIndex((room) => room.id === id);
  if (index < 0) return null;
  db.roomScenes[index] = {
    ...db.roomScenes[index],
    ...data,
    id,
    updatedAt: new Date().toISOString()
  };
  await writeDb(db);
  return db.roomScenes[index];
}

export async function remove(id) {
  const db = await readDb();
  const index = db.roomScenes.findIndex((room) => room.id === id);
  if (index < 0) return false;
  db.roomScenes.splice(index, 1);
  await writeDb(db);
  return true;
}
