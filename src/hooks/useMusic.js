
import { useCallback, useEffect, useRef, useState } from "react";

import {
  getTrending,
  searchSongs,
} from "../services/saavn";

const PAGE_SIZE = 20;

const uniqueSongs = (songs = []) => {
  const map = new Map();

  songs.forEach((song) => {
    if (song?.id) {
      map.set(song.id, song);
    }
  });

  return Array.from(map.values());
};

export default function useMusic() {
  const [songs, setSongs] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const [loading, setLoading] = useState(false);
  const [trendingLoading, setTrendingLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");
  const [trendingError, setTrendingError] = useState("");

  // Existing API pagination starts at page 0.
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchControllerRef = useRef(null);
  const requestIdRef = useRef(0);

  // Load trending songs
  const loadTrending = useCallback(async (signal) => {
    setTrendingLoading(true);
    setTrendingError("");

    try {
      const results = await getTrending(signal);

      if (!signal?.aborted) {
        setSongs(uniqueSongs(results));
      }
    } catch (err) {
      if (err.name !== "AbortError" && !signal?.aborted) {
        setTrendingError("Unable to load trending songs.");
      }
    } finally {
      if (!signal?.aborted) {
        setTrendingLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    loadTrending(controller.signal);

    return () => controller.abort();
  }, [loadTrending]);

  // Search songs
  const search = useCallback(async (query) => {
    const value = query?.trim() || "";

    searchControllerRef.current?.abort();

    const requestId = ++requestIdRef.current;

    if (!value) {
      setSearchQuery("");
      setSearchResults([]);
      setPage(0);
      setHasMore(false);
      setLoading(false);
      setLoadingMore(false);
      setError("");
      return;
    }

    const controller = new AbortController();
    searchControllerRef.current = controller;

    setSearchQuery(value);
    setSearchResults([]);
    setPage(0);
    setHasMore(false);
    setLoading(true);
    setLoadingMore(false);
    setError("");

    try {
      // Existing signature: query, signal, page, limit
      const results = await searchSongs(
        value,
        controller.signal,
        0,
        PAGE_SIZE
      );

      if (
        controller.signal.aborted ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      const normalized = uniqueSongs(results);

      setSearchResults(normalized);
      setPage(0);
      setHasMore(normalized.length >= PAGE_SIZE);
    } catch (err) {
      if (
        err.name !== "AbortError" &&
        requestId === requestIdRef.current
      ) {
        setError("Search failed. Please try again.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  // Load more search results
  const loadMoreSearchResults = useCallback(async () => {
    if (
      !searchQuery ||
      loadingMore ||
      loading ||
      !hasMore
    ) {
      return;
    }

    const nextPage = page + 1;

    searchControllerRef.current?.abort();

    const controller = new AbortController();
    searchControllerRef.current = controller;

    const requestId = ++requestIdRef.current;

    setLoadingMore(true);
    setError("");

    try {
      // Existing signature: query, signal, page, limit
      const results = await searchSongs(
        searchQuery,
        controller.signal,
        nextPage,
        PAGE_SIZE
      );

      if (
        controller.signal.aborted ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      const normalized = uniqueSongs(results);

      setSearchResults((previous) =>
        uniqueSongs([...previous, ...normalized])
      );

      setPage(nextPage);
      setHasMore(normalized.length >= PAGE_SIZE);
    } catch (err) {
      if (
        err.name !== "AbortError" &&
        requestId === requestIdRef.current
      ) {
        setError("Unable to load more songs.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoadingMore(false);
      }
    }
  }, [
    searchQuery,
    loadingMore,
    loading,
    hasMore,
    page,
  ]);

  // Cleanup pending search request
  useEffect(() => {
    return () => {
      searchControllerRef.current?.abort();
    };
  }, []);

  return {
    songs,
    searchResults,

    loading,
    trendingLoading,
    loadingMore,

    error,
    trendingError,

    page,
    hasMore,
    searchQuery,

    search,
    loadTrending,
    loadMoreSearchResults,
  };
}
