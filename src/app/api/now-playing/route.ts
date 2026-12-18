import { NextResponse } from "next/server";

type NowPlaying = {
  isPlaying: boolean;
  title?: string;
  artist?: string;
};

type Listen = {
  track_metadata?: {
    track_name?: string;
    artist_name?: string;
  };
};

type LastFmTrack = {
  name?: string;
  artist?: { "#text"?: string; name?: string };
  "@attr"?: { nowplaying?: string };
};

const LANYARD_API = "https://api.lanyard.rest/v1/users";
const LISTENBRAINZ_API = "https://api.listenbrainz.org/1/user";
const LASTFM_API = "https://ws.audioscrobbler.com/2.0/";
const CACHE_SECONDS = 10;

// Lanyard mirrors a Discord profile's live status, including the Spotify track showing on it.
// It only knows what is playing this second, so there is no "last played" to fall back on.
const getFromLanyard = async (discordId: string): Promise<NowPlaying> => {
  const res = await fetch(`${LANYARD_API}/${encodeURIComponent(discordId)}`, {
    next: { revalidate: CACHE_SECONDS },
  });

  if (!res.ok) throw new Error(`Lanyard responded with ${res.status}`);

  const { data } = await res.json();

  return {
    isPlaying: Boolean(data?.listening_to_spotify && data?.spotify?.song),
    title: data?.spotify?.song,
    artist: data?.spotify?.artist ?? "",
  };
};

// ListenBrainz serves public listens without an API key, so a username is all it needs
const getListens = async (username: string, path: string): Promise<Listen[]> => {
  const res = await fetch(`${LISTENBRAINZ_API}/${encodeURIComponent(username)}/${path}`, {
    next: { revalidate: CACHE_SECONDS },
  });

  if (!res.ok) throw new Error(`ListenBrainz responded with ${res.status}`);

  const data = await res.json();
  return data?.payload?.listens ?? [];
};

const getFromListenBrainz = async (username: string): Promise<NowPlaying> => {
  const [playingNow] = await getListens(username, "playing-now");
  const listen = playingNow ?? (await getListens(username, "listens?count=1"))[0];

  return {
    isPlaying: Boolean(playingNow),
    title: listen?.track_metadata?.track_name,
    artist: listen?.track_metadata?.artist_name ?? "",
  };
};

const getFromLastFm = async (apiKey: string, username: string): Promise<NowPlaying> => {
  const params = new URLSearchParams({
    method: "user.getRecentTracks",
    user: username,
    api_key: apiKey,
    format: "json",
    limit: "1",
  });
  const res = await fetch(`${LASTFM_API}?${params}`, {
    next: { revalidate: CACHE_SECONDS },
  });

  if (!res.ok) throw new Error(`Last.fm responded with ${res.status}`);

  const data = await res.json();
  if (data?.error) throw new Error(`Last.fm error ${data.error}: ${data.message}`);

  // With one track asked for, Last.fm sends a lone object instead of a list when nothing is playing
  const tracks = data?.recenttracks?.track;
  const track: LastFmTrack | undefined = Array.isArray(tracks) ? tracks[0] : tracks;

  return {
    isPlaying: track?.["@attr"]?.nowplaying === "true",
    title: track?.name,
    artist: track?.artist?.["#text"] ?? track?.artist?.name ?? "",
  };
};

export async function GET() {
  const discordId = process.env.LANYARD_DISCORD_ID;
  const lastFmKey = process.env.LASTFM_API_KEY;
  const lastFmUsername = process.env.LASTFM_USERNAME;
  const listenBrainzUsername = process.env.LISTENBRAINZ_USERNAME;

  // Tried in this order; the first one with a track to show wins
  const sources: (() => Promise<NowPlaying>)[] = [];
  if (discordId) sources.push(() => getFromLanyard(discordId));
  if (lastFmKey && lastFmUsername) sources.push(() => getFromLastFm(lastFmKey, lastFmUsername));
  if (listenBrainzUsername) sources.push(() => getFromListenBrainz(listenBrainzUsername));

  if (sources.length === 0) {
    return NextResponse.json({ configured: false });
  }

  for (const getNowPlaying of sources) {
    try {
      const nowPlaying = await getNowPlaying();
      if (nowPlaying.title) return NextResponse.json({ configured: true, ...nowPlaying });
    } catch (error) {
      console.error("Couldn't fetch now playing", error);
    }
  }

  return NextResponse.json({ configured: true, isPlaying: false });
}
