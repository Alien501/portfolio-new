import { NextResponse } from "next/server";

// Open Notify only serves plain http, so the browser can't call it from an https page.
export async function GET() {
  try {
    const res = await fetch("http://api.open-notify.org/astros.json", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`Open Notify responded with ${res.status}`);

    const data = await res.json();
    const count = typeof data?.number === "number" ? data.number : null;

    return NextResponse.json({ count });
  } catch (error) {
    console.error("Couldn't fetch the people in space count", error);
    return NextResponse.json({ count: null });
  }
}
