
const API_URL = (
  import.meta.env.VITE_SAAVN_API_URL ||
  "https://saavn.bycomsolutions.com/api"
).replace(/\/+$/, "");

const DEFAULT_LIMIT = 120;

/* =========================================
   RESPONSE HELPERS
========================================= */

function getPayload(response) {
  return response?.data ?? response;
}

function getArray(response) {
  const data = getPayload(response);

  if (Array.isArray(data)) return data;

  const possibleArrays = [
    data?.results,
    data?.songs,
    data?.albums,
    data?.artists,
    data?.playlists,
    data?.data,
    data?.data?.results,
    data?.data?.songs,
    data?.data?.albums,
    data?.data?.artists,
    data?.data?.playlists,
    data?.data?.data,
  ];

  return possibleArrays.find(Array.isArray) || [];
}

function getUrl(value) {
  if (!value) return "";

  if (typeof value === "string") return value;

  if (Array.isArray(value)) {
    const sorted = [...value].sort((a, b) => {
      const qa = parseInt(a?.quality) || 0;
      const qb = parseInt(b?.quality) || 0;
      return qa - qb;
    });

    return getUrl(sorted[sorted.length - 1]);
  }

  return (
    value.url ||
    value.link ||
    value.downloadUrl ||
    value.download_url ||
    ""
  );
}

function getImage(value) {
  return getUrl(value);
}

function getArtistName(song) {
  const artists =
    song?.artists?.primary ||
    song?.artists?.all ||
    song?.primary_artists ||
    song?.artist ||
    song?.artists;

  if (!artists) return "Unknown Artist";

  if (typeof artists === "string") return artists;

  if (Array.isArray(artists)) {
    return (
      artists
        .map((artist) =>
          typeof artist === "string"
            ? artist
            : artist?.name || artist?.title
        )
        .filter(Boolean)
        .join(", ") || "Unknown Artist"
    );
  }

  return artists.name || artists.title || "Unknown Artist";
}

function getAlbumName(song) {
  if (typeof song?.album === "string") {
    return song.album;
  }

  return (
    song?.album?.name ||
    song?.album?.title ||
    song?.albumName ||
    "Unknown Album"
  );
}

function getSongId(song) {
  return String(
    song?.id ||
    song?.songId ||
    song?.pid ||
    song?.perma_url ||
    ""
  );
}

/* =========================================
   SONG NORMALIZATION
========================================= */

export function normalizeSong(song) {
  if (!song || typeof song !== "object") return null;

  const audio = getUrl(
    song.downloadUrl ||
    song.download_url ||
    song.url ||
    song.media_url ||
    song.audio
  );

  const image = getImage(
    song.image ||
    song.images ||
    song.thumbnail
  );

  const duration = Number(song.duration || 0);

  return {
    id: getSongId(song),

    title:
      song.name ||
      song.title ||
      song.song ||
      "Unknown Song",

    artist: getArtistName(song),
    album: getAlbumName(song),

    image,
    audio,

    duration: Number.isFinite(duration) ? duration : 0,

    language: song.language || "",
    year: song.year || "",
    releaseDate: song.releaseDate || null,
    label: song.label || "",
    playCount: song.playCount || 0,
    hasLyrics: Boolean(song.hasLyrics),

    explicitContent: Boolean(song.explicitContent),

    url: song.perma_url || song.url || "",

    artists: song.artists || null,

    raw: song,
    source: "saavn",
  };
}

export function normalizeSongs(response) {
  const seen = new Set();

  return getArray(response)
    .map(normalizeSong)
    .filter((song) => {
      if (!song || !song.id || seen.has(song.id)) {
        return false;
      }

      seen.add(song.id);
      return true;
    });
}

/* =========================================
   ALBUM NORMALIZATION
========================================= */

export function normalizeAlbum(album) {
  if (!album || typeof album !== "object") return null;

  return {
    id: String(album.id || ""),

    title:
      album.name ||
      album.title ||
      "Unknown Album",

    description: album.description || "",

    artist: getArtistName(album),

    image: getImage(
      album.image ||
      album.images ||
      album.thumbnail
    ),

    url: album.url || "",

    year: album.year || "",
    language: album.language || "",
    type: album.type || "album",

    playCount: album.playCount || 0,

    songCount:
      album.songCount ||
      album.songs?.length ||
      0,

    songs: normalizeSongs({
      data: album.songs || [],
    }),

    raw: album,
    source: "saavn",
  };
}

export function normalizeAlbums(response) {
  return getArray(response)
    .map(normalizeAlbum)
    .filter((item) => item?.id);
}

/* =========================================
   ARTIST NORMALIZATION
========================================= */

export function normalizeArtist(artist) {
  if (!artist || typeof artist !== "object") return null;

  return {
    id: String(artist.id || ""),

    name:
      artist.name ||
      artist.title ||
      "Unknown Artist",

    image: getImage(
      artist.image ||
      artist.images
    ),

    url: artist.url || "",

    role: artist.role || "",
    type: artist.type || "",

    followerCount: artist.followerCount || 0,

    bio: artist.bio || "",

    raw: artist,
    source: "saavn",
  };
}

export function normalizeArtists(response) {
  return getArray(response)
    .map(normalizeArtist)
    .filter((item) => item?.id);
}

/* =========================================
   PLAYLIST NORMALIZATION
========================================= */

export function normalizePlaylist(playlist) {
  if (!playlist || typeof playlist !== "object") return null;

  return {
    id: String(playlist.id || ""),

    title:
      playlist.name ||
      playlist.title ||
      "Unknown Playlist",

    description: playlist.description || "",

    image: getImage(
      playlist.image ||
      playlist.images
    ),

    url: playlist.url || "",

    songCount: playlist.songCount || 0,

    language: playlist.language || "",

    explicitContent: Boolean(playlist.explicitContent),

    songs: normalizeSongs({
      data: playlist.songs || [],
    }),

    raw: playlist,
    source: "saavn",
  };
}

export function normalizePlaylists(response) {
  return getArray(response)
    .map(normalizePlaylist)
    .filter((item) => item?.id);
}

/* =========================================
   HTTP CLIENT
========================================= */

async function fetchAPI(endpoint, options = {}) {
  const {
    signal,
    params = {},
  } = options;

  const url = new URL(`${API_URL}${endpoint}`);

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {
      url.searchParams.set(key, String(value));
    }
  });

  let response;

  try {
    response = await fetch(url.toString(), {
      method: "GET",
      signal,

      headers: {
        Accept: "application/json",
      },
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;

    throw new Error(
      `Network error: ${error.message}`
    );
  }

  if (!response.ok) {
    let message = response.statusText;

    try {
      const errorData = await response.json();

      message =
        errorData?.message ||
        errorData?.error ||
        message;
    } catch {
      // Keep HTTP status text.
    }

    throw new Error(
      `Saavn API Error ${response.status}: ${message}`
    );
  }

  try {
    return await response.json();
  } catch {
    throw new Error("Invalid JSON response from Saavn API");
  }
}

/* =========================================
   SEARCH
========================================= */

// Global search: songs, albums, artists, playlists
export async function searchAll(query, signal) {
  const trimmed = query?.trim();

  if (!trimmed) return null;

  return fetchAPI("/search", {
    signal,
    params: {
      query: trimmed,
    },
  });
}

// Search songs
export async function searchSongs(
  query,
  signal,
  page = 0,
  limit = DEFAULT_LIMIT
) {
  const trimmed = query?.trim();

  if (!trimmed) return [];

  const data = await fetchAPI("/search/songs", {
    signal,
    params: {
      query: trimmed,
      page,
      limit,
    },
  });

  return normalizeSongs(data);
}

// Search albums
export async function searchAlbums(
  query,
  signal,
  page = 0,
  limit = DEFAULT_LIMIT
) {
  if (!query?.trim()) return [];

  const data = await fetchAPI("/search/albums", {
    signal,
    params: {
      query: query.trim(),
      page,
      limit,
    },
  });

  return normalizeAlbums(data);
}

// Search artists
export async function searchArtists(
  query,
  signal,
  page = 0,
  limit = DEFAULT_LIMIT
) {
  if (!query?.trim()) return [];

  const data = await fetchAPI("/search/artists", {
    signal,
    params: {
      query: query.trim(),
      page,
      limit,
    },
  });

  return normalizeArtists(data);
}

// Search playlists
export async function searchPlaylists(
  query,
  signal,
  page = 0,
  limit = DEFAULT_LIMIT
) {
  if (!query?.trim()) return [];

  const data = await fetchAPI("/search/playlists", {
    signal,
    params: {
      query: query.trim(),
      page,
      limit,
    },
  });

  return normalizePlaylists(data);
}

/* =========================================
   SONG DETAILS
========================================= */

// Get songs using IDs or link
export async function getSongsByIds(
  ids,
  signal
) {
  const idList = Array.isArray(ids)
    ? ids.join(",")
    : String(ids || "");

  if (!idList) return [];

  const data = await fetchAPI("/songs", {
    signal,
    params: {
      ids: idList,
    },
  });

  return normalizeSongs(data);
}

// Get song using JioSaavn link
export async function getSongByLink(link, signal) {
  if (!link?.trim()) {
    throw new Error("Song link is required");
  }

  const data = await fetchAPI("/songs", {
    signal,
    params: {
      link: link.trim(),
    },
  });

  return normalizeSongs(data);
}

// Get song by ID
export async function getSongById(id, signal) {
  if (!id) throw new Error("Song ID is required");

  const data = await fetchAPI(
    `/songs/${encodeURIComponent(id)}`,
    { signal }
  );

  return normalizeSongs(data)[0] || null;
}

// Get similar/recommended songs
export async function getSongSuggestions(
  id,
  signal,
  limit = 10
) {
  if (!id) throw new Error("Song ID is required");

  const data = await fetchAPI(
    `/songs/${encodeURIComponent(id)}/suggestions`,
    {
      signal,
      params: { limit },
    }
  );

  return normalizeSongs(data);
}

/* =========================================
   ALBUM DETAILS
========================================= */

// Album by ID
export async function getAlbumById(id, signal) {
  if (!id) throw new Error("Album ID is required");

  const data = await fetchAPI("/albums", {
    signal,
    params: { id },
  });

  const payload = getPayload(data);

  if (Array.isArray(payload)) {
    return normalizeAlbum(payload[0]);
  }

  return normalizeAlbum(
    payload?.results?.[0] ||
    payload?.data ||
    payload
  );
}

// Album by JioSaavn link
export async function getAlbumByLink(link, signal) {
  if (!link?.trim()) {
    throw new Error("Album link is required");
  }

  const data = await fetchAPI("/albums", {
    signal,
    params: { link: link.trim() },
  });

  const payload = getPayload(data);

  if (Array.isArray(payload)) {
    return normalizeAlbum(payload[0]);
  }

  return normalizeAlbum(
    payload?.results?.[0] ||
    payload?.data ||
    payload
  );
}

/* =========================================
   ARTIST DETAILS
========================================= */

// Artist by ID
export async function getArtistById(id, signal) {
  if (!id) throw new Error("Artist ID is required");

  const data = await fetchAPI(
    `/artists/${encodeURIComponent(id)}`,
    { signal }
  );

  const payload = getPayload(data);

  return normalizeArtist(
    payload?.artist ||
    payload?.data ||
    payload
  );
}

// Artist by ID or link
export async function getArtistDetails(
  { id, link } = {},
  signal
) {
  if (!id && !link) {
    throw new Error("Artist ID or link is required");
  }

  const data = await fetchAPI("/artists", {
    signal,
    params: {
      id,
      link,
    },
  });

  const payload = getPayload(data);

  return normalizeArtist(
    payload?.artist ||
    payload?.data ||
    payload
  );
}

// Get artist's songs
export async function getArtistSongs(
  artistId,
  signal,
  {
    page = 0,
    category,
    sort,
  } = {}
) {
  if (!artistId) {
    throw new Error("Artist ID is required");
  }

  const data = await fetchAPI(
    `/artists/${encodeURIComponent(artistId)}/songs`,
    {
      signal,
      params: {
        page,
        category,
        sort,
      },
    }
  );

  return normalizeSongs(data);
}

// Get artist's albums
export async function getArtistAlbums(
  artistId,
  signal,
  {
    page = 0,
    category,
    sort,
  } = {}
) {
  if (!artistId) {
    throw new Error("Artist ID is required");
  }

  const data = await fetchAPI(
    `/artists/${encodeURIComponent(artistId)}/albums`,
    {
      signal,
      params: {
        page,
        category,
        sort,
      },
    }
  );

  return normalizeAlbums(data);
}

/* =========================================
   PLAYLIST DETAILS
========================================= */

// Playlist by ID
export async function getPlaylistById(id, signal) {
  if (!id) throw new Error("Playlist ID is required");

  const data = await fetchAPI("/playlists", {
    signal,
    params: { id },
  });

  const payload = getPayload(data);

  return normalizePlaylist(
    Array.isArray(payload)
      ? payload[0]
      : payload?.results?.[0] ||
        payload?.data ||
        payload
  );
}

/* =========================================
   TRENDING
========================================= */

// Existing trending functionality.
// /trending is retained as an optional endpoint
// because it was already used in your service.

export async function getTrending(
  signal,
  language = "hindi"
) {
  try {
    const data = await fetchAPI("/trending", {
      signal,
      params: { language },
    });

    const songs = normalizeSongs(data);

    if (songs.length > 0) return songs;
  } catch (error) {
    if (error.name === "AbortError") throw error;

    console.warn(
      "Trending API unavailable:",
      error.message
    );
  }

  return searchSongs("Arijit Singh", signal);
}

/* =========================================
   PAGINATION HELPER
========================================= */

export async function getNextSongPage(
  query,
  page = 0,
  limit = DEFAULT_LIMIT,
  signal
) {
  const songs = await searchSongs(
    query,
    signal,
    page,
    limit
  );

  return {
    songs,
    page,
    nextPage: songs.length === limit ? page + 1 : null,
    hasMore: songs.length === limit,
  };
}

/* =========================================
   DEFAULT EXPORT
========================================= */

const SaavnAPI = {
  searchAll,
  searchSongs,
  searchAlbums,
  searchArtists,
  searchPlaylists,

  getSongsByIds,
  getSongById,
  getSongByLink,
  getSongSuggestions,

  getAlbumById,
  getAlbumByLink,

  getArtistById,
  getArtistDetails,
  getArtistSongs,
  getArtistAlbums,

  getPlaylistById,

  getTrending,
  getNextSongPage,

  normalizeSong,
  normalizeSongs,
  normalizeAlbum,
  normalizeArtist,
  normalizePlaylist,
};

export default SaavnAPI;
