import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../data");

/**
 * Persistance JSON légère pour la V1 (remplacée par PostgreSQL via pg en V2).
 */
async function ensureFile(filename, initialItems = []) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const filePath = path.join(DATA_DIR, filename);
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, `${JSON.stringify(initialItems, null, 2)}\n`, "utf8");
  }
  return filePath;
}

export async function readCollection(filename, initialItems = []) {
  const filePath = await ensureFile(filename, initialItems);
  const raw = await fs.readFile(filePath, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function appendRecord(filename, record, initialItems = []) {
  const items = await readCollection(filename, initialItems);
  items.unshift(record);
  const filePath = await ensureFile(filename, initialItems);
  await fs.writeFile(filePath, `${JSON.stringify(items, null, 2)}\n`, "utf8");
  return record;
}

export async function removeRecordById(filename, id, initialItems = []) {
  const items = await readCollection(filename, initialItems);
  const filtered = items.filter((item) => item?.id !== id);
  if (filtered.length === items.length) {
    return false;
  }
  const filePath = await ensureFile(filename, initialItems);
  await fs.writeFile(filePath, `${JSON.stringify(filtered, null, 2)}\n`, "utf8");
  return true;
}

export async function clearCollection(filename) {
  const filePath = await ensureFile(filename);
  await fs.writeFile(filePath, "[]\n", "utf8");
}
