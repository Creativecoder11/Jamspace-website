import fs from "fs";
import path from "path";

/** Local JSON backups in /data. Read + write are synchronous, so calls can't interleave. */
function filePath(name: string) {
  return path.join(process.cwd(), "data", name);
}

export function readLocalJson<T>(name: string): T[] {
  const file = filePath(name);
  if (!fs.existsSync(file)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
    if (Array.isArray(parsed)) return parsed;
    throw new Error("not a JSON array");
  } catch (err) {
    // Set an unreadable file aside, so the next write can't wipe its records.
    console.error(`[Local JSON] ${name} is unreadable — keeping a copy:`, err);
    try {
      fs.renameSync(file, `${file}.corrupt-${Date.now()}`);
    } catch (renameErr) {
      console.error(`[Local JSON] Could not set ${name} aside:`, renameErr);
    }
    return [];
  }
}

/** Writes to a temp file first so a crash mid-write can't truncate the backup. */
export function writeLocalJson<T>(name: string, records: T[]): void {
  const file = filePath(name);
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const temp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(records, null, 2), "utf-8");
    fs.renameSync(temp, file);
  } catch (err) {
    console.error(`[Local JSON] Could not write ${name}:`, err);
  }
}
