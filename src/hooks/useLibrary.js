
import { useCallback, useEffect, useMemo, useState } from "react";

const LIKED_KEY = "svara-liked";
const PLAYLISTS_KEY = "svara-playlists";

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function uniqueSongs(songs = []) {
  const map = new Map();

  songs.forEach((song) => {
    if (song?.id) {
      map.set(String(song.id), song);
    }
  });

  return Array.from(map.values());
}

export default function useLibrary() {
  const [likedSongs, setLikedSongs] = useState(() =>
    readStorage(LIKED_KEY, [])
  );

  const [playlists, setPlaylists] = useState(() =>
    readStorage(PLAYLISTS_KEY, [])
  );

  // Persist liked songs.
  useEffect(() => {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(likedSongs));
    } catch (error) {
      console.error("Unable to save liked songs:", error);
    }
  }, [likedSongs]);

  // Persist playlists.
  useEffect(() => {
    try {
      localStorage.setItem(PLAYLISTS_KEY, JSON.stringify(playlists));
    } catch (error) {
      console.error("Unable to save playlists:", error);
    }
  }, [playlists]);

  // Liked songs lookup.
  const likedSet = useMemo(
    () => new Set(likedSongs.map((song) => String(song.id))),
    [likedSongs]
  );

  const isLiked = useCallback(
    (song) => {
      if (!song?.id) return false;
      return likedSet.has(String(song.id));
    },
    [likedSet]
  );

  // Add or remove liked song.
  const toggleLike = useCallback((song) => {
    if (!song?.id) return;

    setLikedSongs((previous) => {
      const exists = previous.some(
        (item) => String(item.id) === String(song.id)
      );

      if (exists) {
        return previous.filter(
          (item) => String(item.id) !== String(song.id)
        );
      }

      return [song, ...previous];
    });
  }, []);

  const removeLikedSong = useCallback((songId) => {
    setLikedSongs((previous) =>
      previous.filter(
        (song) => String(song.id) !== String(songId)
      )
    );
  }, []);

  const clearLikedSongs = useCallback(() => {
    setLikedSongs([]);
  }, []);

  // Find playlist.
  const getPlaylistById = useCallback(
    (playlistId) =>
      playlists.find(
        (playlist) => String(playlist.id) === String(playlistId)
      ) || null,
    [playlists]
  );

  // Create playlist and return it immediately.
  const createPlaylist = useCallback((name) => {
    const cleanName = String(name || "").trim();

    if (!cleanName) return null;

    const newPlaylist = {
      id: createId(),
      name: cleanName,
      songs: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setPlaylists((previous) => [
      newPlaylist,
      ...previous,
    ]);

    return newPlaylist;
  }, []);

  // Rename playlist.
  const renamePlaylist = useCallback((playlistId, name) => {
    const cleanName = String(name || "").trim();

    if (!cleanName) return;

    setPlaylists((previous) =>
      previous.map((playlist) =>
        String(playlist.id) === String(playlistId)
          ? {
              ...playlist,
              name: cleanName,
              updatedAt: new Date().toISOString(),
            }
          : playlist
      )
    );
  }, []);

  // Delete playlist.
  const deletePlaylist = useCallback((playlistId) => {
    setPlaylists((previous) =>
      previous.filter(
        (playlist) => String(playlist.id) !== String(playlistId)
      )
    );
  }, []);

  // Check whether a song exists in a playlist.
  const isSongInPlaylist = useCallback(
    (playlistId, songId) => {
      const playlist = getPlaylistById(playlistId);

      return Boolean(
        playlist?.songs?.some(
          (song) => String(song.id) === String(songId)
        )
      );
    },
    [getPlaylistById]
  );

  // Add song to playlist.
  const addSongToPlaylist = useCallback((playlistId, song) => {
    if (!playlistId || !song?.id) return false;

    setPlaylists((previous) =>
      previous.map((playlist) => {
        if (String(playlist.id) !== String(playlistId)) {
          return playlist;
        }

        const exists = playlist.songs?.some(
          (item) => String(item.id) === String(song.id)
        );

        if (exists) return playlist;

        return {
          ...playlist,
          songs: [...(playlist.songs || []), song],
          updatedAt: new Date().toISOString(),
        };
      })
    );

    return true;
  }, []);

  // Remove song from playlist.
  const removeSongFromPlaylist = useCallback(
    (playlistId, songId) => {
      setPlaylists((previous) =>
        previous.map((playlist) =>
          String(playlist.id) === String(playlistId)
            ? {
                ...playlist,
                songs: (playlist.songs || []).filter(
                  (song) => String(song.id) !== String(songId)
                ),
                updatedAt: new Date().toISOString(),
              }
            : playlist
        )
      );
    },
    []
  );

  // Remove duplicates from existing playlist data.
  const normalizedPlaylists = useMemo(
    () =>
      playlists.map((playlist) => ({
        ...playlist,
        songs: uniqueSongs(playlist.songs || []),
      })),
    [playlists]
  );

  return {
    likedSongs,
    playlists: normalizedPlaylists,

    setLikedSongs,
    setPlaylists,

    likedSet,
    isLiked,
    toggleLike,
    removeLikedSong,
    clearLikedSongs,

    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    getPlaylistById,

    addSongToPlaylist,
    removeSongFromPlaylist,
    isSongInPlaylist,
  };
}
