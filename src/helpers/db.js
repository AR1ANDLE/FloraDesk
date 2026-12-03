import { openDB } from "idb";

const DB_NAME = "FloraDesk";
const DB_VERSION = 1;
export const DB_STORE_NAME = "plants";

let dbpromise;

export function getDB() {
  if (!dbpromise) {
    dbpromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(DB_STORE_NAME)) {
          db.createObjectStore(DB_STORE_NAME, { keyPath: "id" });
        }
      },
    });
  }
  return dbpromise;
}
