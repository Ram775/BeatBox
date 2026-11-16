
import { useEffect } from "react";
import { Search as SearchIcon, LoaderCircle, AlertCircle, Music2 } from "lucide-react";

import TrackList from "../components/music/TrackList";
import EmptyState from "../components/common/EmptyState";

export default function SearchPage({
  query = "",
  songs = [],
  loading = false,
  error = "",
  hasMore = false,
  loadingMore = false,
  onLoadMore,
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
}) {
  const hasQuery = Boolean(query.trim());

  useEffect(() => {
    // Keep the search page positioned at the top for a new query.
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [query]);

  return (
    <section className="min-h-[70vh] px-4 pb-32 pt-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-purple-400">
            <SearchIcon size={16} />
            Music Search
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Search Results
          </h1>

          {hasQuery ? (
            <p className="mt-2 text-sm text-white/50">
              Results for{" "}
              <span className="font-semibold text-white/80">
                "{query}"
              </span>
            </p>
          ) : (
            <p className="mt-2 text-sm text-white/50">
              Search for your favourite songs and artists.
            </p>
          )}
        </div>

        {!hasQuery && (
          <EmptyState
            icon={SearchIcon}
            title="Find your favourite music"
            description="Search songs, artists and albums to start listening."
          />
        )}

        {hasQuery && loading && (
          <div className="flex min-h-52 flex-col items-center justify-center gap-4">
            <LoaderCircle
              size={34}
              className="animate-spin text-purple-400"
            />
            <p className="text-sm text-white/50">
              Finding your music...
            </p>
          </div>
        )}

        {hasQuery && !loading && error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/10 p-5">
            <AlertCircle
              size={21}
              className="mt-0.5 shrink-0 text-red-400"
            />
            <div>
              <h3 className="font-semibold text-white">
                Something went wrong
              </h3>
              <p className="mt-1 text-sm text-white/60">
                {error}
              </p>
            </div>
          </div>
        )}

        {hasQuery && !loading && !error && songs.length > 0 && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Songs
                </h2>
                <p className="mt-1 text-xs text-white/40">
                  {songs.length} songs found
                </p>
              </div>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50">
                Search
              </span>
            </div>

            <TrackList
              songs={songs}
              current={current}
              playing={playing}
              onPlay={onPlay}
              onLike={onLike}
              isLiked={isLiked}
            />

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={onLoadMore}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:border-purple-400/40 hover:bg-purple-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loadingMore ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                      Loading...
                    </>
                  ) : (
                    "Load More Songs"
                  )}
                </button>
              </div>
            )}
          </>
        )}

        {hasQuery &&
          !loading &&
          !error &&
          songs.length === 0 && (
            <EmptyState
              icon={Music2}
              title="No songs found"
              description={`We couldn't find any songs for "${query}". Try another song or artist name.`}
            />
          )}
      </div>
    </section>
  );
}
