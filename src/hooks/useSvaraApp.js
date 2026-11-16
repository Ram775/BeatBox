
import { useCallback, useState } from "react";
import useAudioPlayer from "./useAudioPlayer";
import useMusic from "./useMusic";
import useLibrary from "./useLibrary";

export default function useSvaraApp() {
  const [activeTab, setActiveTab] = useState("Home");
  const [query, setQuery] = useState("");
  const [volume, setVolume] = useState(0.7);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  const music = useMusic();
  const player = useAudioPlayer();
  const library = useLibrary();

  const handleSearch = useCallback(
    (value) => {
      const searchValue = String(value || "").trim();

      setQuery(value || "");
      setActiveTab("Search");

      if (!searchValue) return;

      music.search(searchValue);
    },
    [music.search]
  );

  const getCurrentQueue = useCallback(() => {
    if (activeTab === "Playlist" && selectedPlaylist) {
      return selectedPlaylist.songs || [];
    }

    if (activeTab === "Liked Songs") {
      return library.likedSongs;
    }

    if (activeTab === "Search") {
      return music.searchResults;
    }

    return music.songs;
  }, [
    activeTab,
    selectedPlaylist,
    library.likedSongs,
    music.searchResults,
    music.songs,
  ]);

  const playSong = useCallback(
    (song, songs = []) => {
      if (!song) return;

      const queue =
        Array.isArray(songs) && songs.length
          ? songs
          : getCurrentQueue();

      player.playSong(song, queue);
    },
    [getCurrentQueue, player.playSong]
  );

  const playPrevious = useCallback(
    () => player.playPrevious(),
    [player.playPrevious]
  );

  const playNext = useCallback(
    () => player.playNext(),
    [player.playNext]
  );

  const changeVolume = useCallback(
    (value) => {
      const numericValue = Number(value);

      const safeVolume = Number.isFinite(numericValue)
        ? Math.max(0, Math.min(1, numericValue))
        : 0;

      setVolume(safeVolume);

      if (player.audioRef.current) {
        player.audioRef.current.volume = safeVolume;
      }
    },
    [player.audioRef]
  );

  const openPlaylist = useCallback((playlist) => {
    if (!playlist) return;

    setSelectedPlaylist(playlist);
    setActiveTab("Playlist");
  }, []);

  const createPlaylist = useCallback(
    (name) => {
      const playlist = library.createPlaylist(name);

      if (playlist) {
        setSelectedPlaylist(playlist);
        setActiveTab("Playlist");
      }

      return playlist;
    },
    [library.createPlaylist]
  );

  const refreshSelectedPlaylist = useCallback(() => {
    if (!selectedPlaylist?.id) return;

    const updatedPlaylist = library.getPlaylistById(
      selectedPlaylist.id
    );

    if (updatedPlaylist) {
      setSelectedPlaylist(updatedPlaylist);
    } else {
      setSelectedPlaylist(null);
      setActiveTab("Home");
    }
  }, [selectedPlaylist, library.getPlaylistById]);

  const addSongToPlaylist = useCallback(
    (playlistId, song) => {
      library.addSongToPlaylist(playlistId, song);

      if (String(selectedPlaylist?.id) === String(playlistId)) {
        setSelectedPlaylist((previous) => {
          if (!previous) return previous;

          const exists = previous.songs?.some(
            (item) => String(item.id) === String(song?.id)
          );

          if (exists || !song?.id) return previous;

          return {
            ...previous,
            songs: [...(previous.songs || []), song],
          };
        });
      }
    },
    [library.addSongToPlaylist, selectedPlaylist?.id]
  );

  const removeSongFromPlaylist = useCallback(
    (playlistId, songId) => {
      library.removeSongFromPlaylist(playlistId, songId);

      if (String(selectedPlaylist?.id) === String(playlistId)) {
        setSelectedPlaylist((previous) => {
          if (!previous) return previous;

          return {
            ...previous,
            songs: (previous.songs || []).filter(
              (song) => String(song.id) !== String(songId)
            ),
          };
        });
      }
    },
    [library.removeSongFromPlaylist, selectedPlaylist?.id]
  );

  return {
    activeTab,
    setActiveTab,

    query,
    setQuery,
    handleSearch,

    volume,
    changeVolume,

    selectedPlaylist,
    setSelectedPlaylist,
    openPlaylist,
    createPlaylist,
    refreshSelectedPlaylist,

    playSong,
    playNext,
    playPrevious,

    addSongToPlaylist,
    removeSongFromPlaylist,

    music,
    player,
    library,
  };
}
