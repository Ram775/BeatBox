
import { useCallback, useEffect, useRef, useState } from "react";

export default function useAudioPlayer() {
  const audioRef = useRef(null);

  const queueRef = useRef([]);
  const currentIndexRef = useRef(-1);
  const currentRef = useRef(null);

  const repeatRef = useRef(false);
  const shuffleRef = useRef(false);
  const playingRef = useRef(false);

  const [current, setCurrent] = useState(null);
  const [queue, setQueue] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [shuffle, setShuffle] = useState(false);

  // Keep refs synchronized with state.
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  useEffect(() => {
    shuffleRef.current = shuffle;
  }, [shuffle]);

  // Create audio instance once.
  useEffect(() => {
    const audio = new Audio();

    audio.preload = "auto";
    audio.volume = 0.7;

    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime || 0);
    };

    const handleLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };

    const handleLoadStart = () => {
      setLoading(true);
      setError("");
    };

    const handleCanPlay = () => {
      setLoading(false);
      setBuffering(false);
    };

    const handleWaiting = () => {
      if (!audio.paused) {
        setBuffering(true);
      }
    };

    const handlePlaying = () => {
      setLoading(false);
      setBuffering(false);
      setPlaying(true);
    };

    const handlePause = () => {
      setPlaying(false);
      setBuffering(false);
    };

    const handleError = () => {
      if (!audio.src) return;

      setLoading(false);
      setBuffering(false);
      setPlaying(false);
      setError("Audio stream could not load. Please try another track.");
    };

    const handleEnded = () => {
      if (repeatRef.current) {
        audio.currentTime = 0;

        audio.play().catch(() => {
          setPlaying(false);
          setError("Unable to replay this track.");
        });

        return;
      }

      const songs = queueRef.current;
      const nextIndex = currentIndexRef.current + 1;

      if (nextIndex < songs.length) {
        playSongInternal(songs[nextIndex], songs, nextIndex);
      } else {
        setPlaying(false);
        setProgress(0);
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("loadstart", handleLoadStart);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();

      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("loadstart", handleLoadStart);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("ended", handleEnded);

      audio.removeAttribute("src");
      audio.load();

      audioRef.current = null;
    };
  }, []);

  // Internal playback function.
  const playSongInternal = useCallback((song, songs = [], index = -1) => {
    const audio = audioRef.current;

    if (!audio || !song) return;

    if (!song.audio) {
      setError("Audio URL is not available for this song.");
      setPlaying(false);
      return;
    }

    const nextQueue = Array.isArray(songs) ? songs : [];

    queueRef.current = nextQueue;
    currentIndexRef.current = index;
    currentRef.current = song;

    setQueue(nextQueue);
    setCurrent(song);
    setProgress(0);
    setDuration(Number(song.duration) || 0);
    setError("");
    setLoading(true);
    setBuffering(false);

    audio.pause();
    audio.src = song.audio;
    audio.currentTime = 0;
    audio.load();

    audio.play().catch((playError) => {
      setLoading(false);
      setBuffering(false);
      setPlaying(false);

      if (playError.name !== "AbortError") {
        setError("Unable to play this song. Please try again.");
      }
    });
  }, []);

  // Play selected song and update queue.
  const playSong = useCallback((song, songs = []) => {
    if (!song) return;

    const audio = audioRef.current;

    const nextQueue = Array.isArray(songs) && songs.length
      ? songs
      : queueRef.current;

    let index = nextQueue.findIndex(
      (item) => item.id === song.id
    );

    if (index === -1) {
      index = 0;
      queueRef.current = [song];
      currentIndexRef.current = 0;

      playSongInternal(song, [song], 0);
      return;
    }

    // Update queue even if the same song is already playing.
    queueRef.current = nextQueue;
    currentIndexRef.current = index;

    if (currentRef.current?.id === song.id && audio) {
      setQueue(nextQueue);

      if (audio.paused) {
        audio.play().catch(() => {
          setError("Unable to resume playback.");
        });
      } else {
        audio.pause();
      }

      return;
    }

    playSongInternal(song, nextQueue, index);
  }, [playSongInternal]);

  // Play or pause current track.
  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;

    if (!audio || !currentRef.current) return;

    if (audio.paused) {
      audio.play().catch(() => {
        setError("Unable to resume playback.");
      });
    } else {
      audio.pause();
    }
  }, []);

  // Next track.
  const playNext = useCallback(() => {
    const songs = queueRef.current;

    if (!songs.length) return;

    let nextIndex;

    if (shuffleRef.current && songs.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * songs.length);
      } while (nextIndex === currentIndexRef.current);
    } else {
      nextIndex = currentIndexRef.current + 1;

      if (nextIndex >= songs.length) {
        nextIndex = 0;
      }
    }

    playSongInternal(songs[nextIndex], songs, nextIndex);
  }, [playSongInternal]);

  // Previous track.
  const playPrevious = useCallback(() => {
    const songs = queueRef.current;
    const audio = audioRef.current;

    if (!songs.length) return;

    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setProgress(0);
      return;
    }

    let previousIndex = currentIndexRef.current - 1;

    if (previousIndex < 0) {
      previousIndex = songs.length - 1;
    }

    playSongInternal(songs[previousIndex], songs, previousIndex);
  }, [playSongInternal]);

  // Seek audio.
  const seek = useCallback((value) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(Number(value))) return;

    const safeValue = Math.max(
      0,
      Math.min(Number(value), audio.duration || 0)
    );

    audio.currentTime = safeValue;
    setProgress(safeValue);
  }, []);

  // Toggle repeat.
  const toggleRepeat = useCallback(() => {
    setRepeat((previous) => !previous);
  }, []);

  // Toggle shuffle.
  const toggleShuffle = useCallback(() => {
    setShuffle((previous) => !previous);
  }, []);

  return {
    audioRef,

    current,
    queue,
    playing,
    loading,
    buffering,
    error,

    progress,
    duration,

    repeat,
    shuffle,

    playSong,
    togglePlayPause,
    playNext,
    playPrevious,
    seek,

    toggleRepeat,
    toggleShuffle,
  };
}
