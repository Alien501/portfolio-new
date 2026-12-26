type LanyardActivity = {
  type: number;
  name: string;
};

export type LanyardPresence = {
  listening_to_spotify?: boolean;
  spotify?: { song?: string; artist?: string } | null;
  activities?: LanyardActivity[];
};

const LANYARD_API = "https://api.lanyard.rest/v1/users";
const CACHE_SECONDS = 10;

// Lanyard mirrors a Discord profile's live status. It only knows about this very second.
export const getPresence = async (discordId: string): Promise<LanyardPresence> => {
  const res = await fetch(`${LANYARD_API}/${encodeURIComponent(discordId)}`, {
    next: { revalidate: CACHE_SECONDS },
  });

  if (!res.ok) throw new Error(`Lanyard responded with ${res.status}`);

  return (await res.json()).data ?? {};
};
