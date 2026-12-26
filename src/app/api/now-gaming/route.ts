import { NextResponse } from "next/server";
import { getPresence } from "@/lib/lanyard";

const PLAYING = 0;

// Discord files these under "playing" too
const NOT_GAMES = /visual studio|^code$|cursor|zed|intellij|webstorm|pycharm|android studio|xcode|figma|spotify/i;

export async function GET() {
  const discordId = process.env.LANYARD_DISCORD_ID;
  if (!discordId) return NextResponse.json({ game: null });

  try {
    const { activities = [] } = await getPresence(discordId);
    const game = activities.find(({ type, name }) => type === PLAYING && !NOT_GAMES.test(name));

    return NextResponse.json({ game: game?.name ?? null });
  } catch (error) {
    console.error("Couldn't fetch the current game", error);
    return NextResponse.json({ game: null });
  }
}
