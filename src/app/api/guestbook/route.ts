import { NextResponse } from "next/server";
import { getList, isRateLimited, isStoreConfigured, pushToList } from "@/lib/store";

type Entry = {
  name: string;
  message: string;
  at: number;
};

const GUESTBOOK_KEY = "guestbook";
const MAX_ENTRIES = 200;
const ENTRIES_SHOWN = 30;
const COOLDOWN_SECONDS = 60;
const LINK_PATTERN = /https?:|www\.|\.[a-z]{2,}\//i;

const clean = (value: unknown) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";

const getEntries = async (): Promise<Entry[]> => {
  const raw = await getList(GUESTBOOK_KEY, ENTRIES_SHOWN);

  return raw.flatMap((item) => {
    try {
      // Upstash hands JSON values back already parsed; the local file store keeps them as strings
      return [typeof item === "string" ? JSON.parse(item) : item];
    } catch {
      return [];
    }
  });
};

export async function GET() {
  if (!isStoreConfigured) return NextResponse.json({ configured: false, entries: [] });

  try {
    return NextResponse.json({ configured: true, entries: await getEntries() });
  } catch (error) {
    console.error("Couldn't read the guestbook", error);
    return NextResponse.json({ configured: true, entries: [] });
  }
}

export async function POST(request: Request) {
  if (!isStoreConfigured) {
    return NextResponse.json({ error: "The guestbook is closed right now." }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const name = clean(body?.name);
  const message = clean(body?.message);

  // A hidden field that people never see; anything filling it in is a bot
  if (clean(body?.website)) return NextResponse.json({ ok: true });

  if (name.length < 2 || name.length > 24) {
    return NextResponse.json({ error: "Name must be 2 to 24 characters." }, { status: 400 });
  }
  if (message.length < 2 || message.length > 80) {
    return NextResponse.json({ error: "Message must be 2 to 80 characters." }, { status: 400 });
  }
  if (LINK_PATTERN.test(name) || LINK_PATTERN.test(message)) {
    return NextResponse.json({ error: "No links, please." }, { status: 400 });
  }

  try {
    const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

    if (await isRateLimited(`guestbook-cooldown:${visitor}`, COOLDOWN_SECONDS)) {
      return NextResponse.json({ error: "One at a time. Try again in a minute." }, { status: 429 });
    }

    const entry: Entry = { name, message, at: Date.now() };
    await pushToList(GUESTBOOK_KEY, JSON.stringify(entry), MAX_ENTRIES);

    return NextResponse.json({ ok: true, entries: await getEntries() });
  } catch (error) {
    console.error("Couldn't sign the guestbook", error);
    return NextResponse.json({ error: "Something went wrong. Try again later." }, { status: 500 });
  }
}
