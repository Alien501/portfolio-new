import { promises as fs } from "fs";
import path from "path";

// A tiny key-value store for the visitor count and guestbook.
// In production it talks to Upstash Redis over REST; in local development it falls back to a JSON file.

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const LOCAL_FILE = path.join(process.cwd(), ".data", "store.json");

type LocalStore = {
  counters: Record<string, number>;
  lists: Record<string, string[]>;
  expiries: Record<string, number>;
};

const hasRedis = Boolean(REDIS_URL && REDIS_TOKEN);
const hasLocalFile = !hasRedis && process.env.NODE_ENV !== "production";

export const isStoreConfigured = hasRedis || hasLocalFile;

const redis = async <T>(command: (string | number)[]): Promise<T> => {
  const res = await fetch(REDIS_URL as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`Upstash responded with ${res.status}`);

  return (await res.json()).result as T;
};

const readLocal = async (): Promise<LocalStore> => {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
  } catch {
    return { counters: {}, lists: {}, expiries: {} };
  }
};

const writeLocal = async (store: LocalStore) => {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(store, null, 2));
};

export const increment = async (key: string): Promise<number> => {
  if (hasRedis) return redis<number>(["INCR", key]);

  const store = await readLocal();
  store.counters[key] = (store.counters[key] ?? 0) + 1;
  await writeLocal(store);
  return store.counters[key];
};

export const getCount = async (key: string): Promise<number> => {
  if (hasRedis) return Number((await redis<string | null>(["GET", key])) ?? 0);

  return (await readLocal()).counters[key] ?? 0;
};

// Adds to the front of a list and drops anything past maxLength
export const pushToList = async (key: string, value: string, maxLength: number) => {
  if (hasRedis) {
    await redis(["LPUSH", key, value]);
    await redis(["LTRIM", key, 0, maxLength - 1]);
    return;
  }

  const store = await readLocal();
  store.lists[key] = [value, ...(store.lists[key] ?? [])].slice(0, maxLength);
  await writeLocal(store);
};

export const getList = async (key: string, count: number): Promise<string[]> => {
  if (hasRedis) return redis<string[]>(["LRANGE", key, 0, count - 1]);

  return ((await readLocal()).lists[key] ?? []).slice(0, count);
};

// True if this key was already claimed within the last `seconds`; otherwise claims it
export const isRateLimited = async (key: string, seconds: number): Promise<boolean> => {
  if (hasRedis) {
    const claimed = await redis<string | null>(["SET", key, "1", "NX", "EX", seconds]);
    return claimed === null;
  }

  const store = await readLocal();
  const now = Date.now();

  if ((store.expiries[key] ?? 0) > now) return true;

  store.expiries[key] = now + seconds * 1000;
  await writeLocal(store);
  return false;
};
