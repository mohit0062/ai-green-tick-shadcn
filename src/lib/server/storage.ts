import fs from "node:fs";
import path from "node:path";
import { dataDir } from "./core/paths.mjs";

/**
 * Where uploaded files live. The media store and the /media route only talk to this interface,
 * so a hosted version (Vercel Blob, R2) is one new class plus one line in getStorage().
 * Keys are flat file names such as "0123456789abcdef.png". No folders, no dots at the start.
 */
export interface Storage {
  /** Writes a new file. Never overwrites: rejects when the key exists. */
  put(key: string, bytes: Uint8Array): Promise<void>;
  /** The file bytes, or null when there is no such file. */
  get(key: string): Promise<Buffer | null>;
  /** Removes a file. No error when it is already gone. */
  delete(key: string): Promise<void>;
  /** All keys that start with the prefix. */
  list(prefix?: string): Promise<string[]>;
}

const KEY = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;

function okKey(key: string): string {
  if (!KEY.test(key) || key.includes("..")) throw new Error("Invalid storage key.");
  return key;
}

/** Files in ADMIN_DATA_DIR/uploads, outside public/. Folder mode 0700, file mode 0600. */
export class LocalDiskStorage implements Storage {
  private readonly root: () => string;
  constructor(root: () => string = () => path.join(dataDir(), "uploads")) {
    this.root = root;
  }

  async put(key: string, bytes: Uint8Array): Promise<void> {
    const dir = this.root();
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    fs.writeFileSync(path.join(dir, okKey(key)), bytes, { flag: "wx", mode: 0o600 });
  }

  async get(key: string): Promise<Buffer | null> {
    const safe = okKey(key);
    try {
      return fs.readFileSync(path.join(this.root(), safe));
    } catch {
      return null;
    }
  }

  async delete(key: string): Promise<void> {
    fs.rmSync(path.join(this.root(), okKey(key)), { force: true });
  }

  async list(prefix = ""): Promise<string[]> {
    try {
      return fs.readdirSync(this.root()).filter((f) => f.startsWith(prefix) && KEY.test(f));
    } catch {
      return [];
    }
  }
}

let current: Storage | null = null;

/** The storage in use. Today always local disk. To use Blob: return new BlobStorage() here when BLOB_READ_WRITE_TOKEN is set. */
export function getStorage(): Storage {
  return (current ??= new LocalDiskStorage());
}
