import { NextResponse } from "next/server";

type Listen = {
  track_metadata?: {
    track_name?: string;
    artist_name?: string;
  };
};

const LISTENBRAINZ_API = "https://api.listenbrainz.org/1/user";

const getListens = async (username: string, path: string): Promise<Listen[]> => {
  const res = await fetch(`${LISTENBRAINZ_API}/${encodeURIComponent(username)}/${path}`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) throw new Error(`ListenBrainz responded with ${res.status}`);

  const data = await res.json();
  console.log(data);
  return data?.payload?.listens ?? [];
};

export async function GET() {
  const username = process.env.LISTENBRAINZ_USERNAME;

  if (!username) {
    return NextResponse.json({ configured: false });
  }

  try {
    const [playingNow] = await getListens(username, "playing-now");
    const isPlaying = Boolean(playingNow);
    const listen = playingNow ?? (await getListens(username, "listens?count=1"))[0];
    const title = listen?.track_metadata?.track_name;

    if (!title) {
      return NextResponse.json({ configured: true, isPlaying: false });
    }

    return NextResponse.json({
      configured: true,
      isPlaying,
      title,
      artist: listen?.track_metadata?.artist_name ?? "",
    });
  } catch (error) {
    console.error("Couldn't fetch now playing from ListenBrainz", error);
    return NextResponse.json({ configured: true, isPlaying: false });
  }
}
