import { NextResponse } from "next/server";
import { getCount, increment, isStoreConfigured } from "@/lib/store";

const VISITORS_KEY = "visitors";

const respond = async (getVisitors: () => Promise<number>) => {
  if (!isStoreConfigured) return NextResponse.json({ configured: false });

  try {
    return NextResponse.json({ configured: true, count: await getVisitors() });
  } catch (error) {
    console.error("Couldn't reach the visitor count", error);
    return NextResponse.json({ configured: true, count: null });
  }
};

export async function GET() {
  return respond(() => getCount(VISITORS_KEY));
}

export async function POST() {
  return respond(() => increment(VISITORS_KEY));
}
