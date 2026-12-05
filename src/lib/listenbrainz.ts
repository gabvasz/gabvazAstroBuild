export interface TopAlbum {
  rank: number;
  name: string;
  artist: string;
  playcount: number;
  url: string;
  imageUrl: string;
}

export interface ListenBrainzResult {
  albums: TopAlbum[];
  username: string;
  profileUrl: string;
  status: "ok" | "empty" | "not-found" | "error";
}

const LISTENBRAINZ_API = "https://api.listenbrainz.org/1";
const SEVEN_DAYS_SECONDS = 7 * 24 * 60 * 60;
const MAX_PAGES = 4;
const PAGE_SIZE = 100;

interface RawMbidArtist {
  artist_credit_name?: string;
  join_phrase?: string;
}

interface RawListen {
  listened_at?: number;
  track_metadata?: {
    artist_name?: string;
    track_name?: string;
    release_name?: string;
    additional_info?: {
      spotify_album_id?: string;
      origin_url?: string;
      spotify_id?: string;
      release_mbid?: string;
    };
    mbid_mapping?: {
      caa_id?: number | string;
      caa_release_mbid?: string;
      release_mbid?: string;
      artists?: RawMbidArtist[];
    };
  };
}

function sanitizeHttpUrl(url: string | undefined): string {
  if (!url) return "";
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Ignore invalid URLs
  }
  return "";
}

function normalizeSpotifyAlbumUrl(raw: string | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return sanitizeHttpUrl(trimmed);
  }
  if (trimmed.startsWith("spotify:album:")) {
    const id = trimmed.slice("spotify:album:".length).trim();
    return id ? `https://open.spotify.com/album/${encodeURIComponent(id)}` : "";
  }
  if (/^[A-Za-z0-9]{22}$/.test(trimmed)) {
    return `https://open.spotify.com/album/${trimmed}`;
  }
  return "";
}

function buildCoverArtUrl(
  caaReleaseMbid?: string,
  caaId?: number | string,
): string {
  const mbid = caaReleaseMbid?.trim();
  const id = caaId !== undefined && caaId !== null ? String(caaId).trim() : "";
  if (!mbid || !id) return "";
  return `https://coverartarchive.org/release/${encodeURIComponent(mbid)}/${encodeURIComponent(id)}-500.jpg`;
}

export function aggregateTopAlbumsFromListens(
  listens: RawListen[],
  options: {
    cutoffTs: number;
    profileUrl: string;
    limit?: number;
  },
): TopAlbum[] {
  const { cutoffTs, profileUrl, limit = 5 } = options;

  interface Bucket {
    name: string;
    artistCounts: Map<string, number>;
    playcount: number;
    latestTs: number;
    spotifyAlbumUrl: string;
    originUrl: string;
    releaseMbid: string;
    imageUrl: string;
  }

  const buckets = new Map<string, Bucket>();

  for (const listen of listens) {
    const ts = typeof listen.listened_at === "number" ? listen.listened_at : 0;
    if (ts > 0 && ts < cutoffTs) continue;

    const meta = listen.track_metadata;
    if (!meta) continue;

    const releaseName = (meta.release_name || meta.track_name || "").trim();
    if (!releaseName) continue;

    const artistName = (
      meta.mbid_mapping?.artists?.[0]?.artist_credit_name ||
      meta.artist_name ||
      "Unknown artist"
    ).trim();

    const spotifyAlbumUrl = normalizeSpotifyAlbumUrl(
      meta.additional_info?.spotify_album_id,
    );
    const originUrl =
      sanitizeHttpUrl(meta.additional_info?.origin_url) ||
      sanitizeHttpUrl(meta.additional_info?.spotify_id);
    const releaseMbid = (
      meta.mbid_mapping?.caa_release_mbid ||
      meta.mbid_mapping?.release_mbid ||
      meta.additional_info?.release_mbid ||
      ""
    ).trim();
    const coverUrl = buildCoverArtUrl(
      meta.mbid_mapping?.caa_release_mbid,
      meta.mbid_mapping?.caa_id,
    );

    const key =
      spotifyAlbumUrl ||
      (releaseMbid ? `mbid:${releaseMbid}` : "") ||
      `${releaseName.toLowerCase()}::${artistName.toLowerCase()}`;

    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        name: releaseName,
        artistCounts: new Map(),
        playcount: 0,
        latestTs: ts,
        spotifyAlbumUrl,
        originUrl,
        releaseMbid,
        imageUrl: coverUrl,
      };
      buckets.set(key, bucket);
    }

    bucket.playcount += 1;
    bucket.artistCounts.set(
      artistName,
      (bucket.artistCounts.get(artistName) ?? 0) + 1,
    );
    if (ts > bucket.latestTs) bucket.latestTs = ts;
    if (!bucket.imageUrl && coverUrl) bucket.imageUrl = coverUrl;
    if (!bucket.spotifyAlbumUrl && spotifyAlbumUrl) {
      bucket.spotifyAlbumUrl = spotifyAlbumUrl;
    }
    if (!bucket.releaseMbid && releaseMbid) bucket.releaseMbid = releaseMbid;
    if (!bucket.originUrl && originUrl) bucket.originUrl = originUrl;
  }

  const sorted = Array.from(buckets.values()).sort((a, b) => {
    if (b.playcount !== a.playcount) return b.playcount - a.playcount;
    return b.latestTs - a.latestTs;
  });

  return sorted.slice(0, limit).map((bucket, index) => {
    let topArtist = "Unknown artist";
    let topArtistCount = -1;
    for (const [artist, count] of bucket.artistCounts.entries()) {
      if (count > topArtistCount) {
        topArtist = artist;
        topArtistCount = count;
      }
    }

    const lastFmAlbumUrl =
      topArtist && bucket.name
        ? `https://www.last.fm/music/${encodeURIComponent(topArtist)}/${encodeURIComponent(bucket.name)}`
        : "";

    return {
      rank: index + 1,
      name: bucket.name,
      artist: topArtist,
      playcount: bucket.playcount,
      url:
        bucket.spotifyAlbumUrl ||
        lastFmAlbumUrl ||
        bucket.originUrl ||
        profileUrl,
      imageUrl: bucket.imageUrl,
    };
  });
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function resolveServerSpotifyCover(spotifyUrl: string): Promise<string> {
  if (!spotifyUrl.includes("open.spotify.com/")) return "";
  try {
    const res = await fetch(
      `https://open.spotify.com/oembed?url=${encodeURIComponent(spotifyUrl)}`,
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!res.ok) return "";
    const data = (await res.json()) as { thumbnail_url?: string };
    return sanitizeHttpUrl(data.thumbnail_url);
  } catch {
    return "";
  }
}

export async function fetchListenBrainzTopAlbums(options?: {
  username?: string;
  limit?: number;
  allowServerOembed?: boolean;
}): Promise<ListenBrainzResult> {
  const username =
    options?.username?.trim() ||
    import.meta.env.PUBLIC_LISTENBRAINZ_USERNAME?.trim() ||
    import.meta.env.LISTENBRAINZ_USERNAME?.trim() ||
    "gridsemmargem";

  const limit = options?.limit ?? 5;
  const profileUrl = "https://www.last.fm/user/gridsemmargem";
  const cutoffTs = Math.floor(Date.now() / 1000) - SEVEN_DAYS_SECONDS;

  const collected: RawListen[] = [];
  let maxTs: number | undefined;

  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      if (page > 0) {
        await delay(300);
      }

      const params = new URLSearchParams({ count: String(PAGE_SIZE) });
      if (maxTs !== undefined) {
        params.set("max_ts", String(maxTs));
      }

      const url = `${LISTENBRAINZ_API}/user/${encodeURIComponent(username)}/listens?${params.toString()}`;
      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(8000),
      });

      if (response.status === 404) {
        return { albums: [], username, profileUrl, status: "not-found" };
      }

      if (!response.ok) {
        return { albums: [], username, profileUrl, status: "error" };
      }

      const data = (await response.json()) as {
        payload?: { listens?: RawListen[] };
      };
      const batch = Array.isArray(data?.payload?.listens)
        ? data.payload!.listens!
        : [];

      if (batch.length === 0) break;

      collected.push(...batch);

      const oldest = batch[batch.length - 1]?.listened_at;
      if (
        batch.length < PAGE_SIZE ||
        typeof oldest !== "number" ||
        oldest <= cutoffTs
      ) {
        break;
      }

      maxTs = oldest - 1;
    }

    const albums = aggregateTopAlbumsFromListens(collected, {
      cutoffTs,
      profileUrl,
      limit,
    });

    if (options?.allowServerOembed && typeof window === "undefined") {
      await Promise.all(
        albums.map(async (album) => {
          if (!album.imageUrl && album.url.includes("open.spotify.com/")) {
            album.imageUrl = await resolveServerSpotifyCover(album.url);
          }
        }),
      );
    }

    return {
      albums,
      username,
      profileUrl,
      status: albums.length > 0 ? "ok" : "empty",
    };
  } catch {
    return {
      albums: [],
      username,
      profileUrl,
      status: "error",
    };
  }
}
