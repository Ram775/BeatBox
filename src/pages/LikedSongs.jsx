
import { memo } from "react";
import { Heart, Play, Music2 } from "lucide-react";
import TrackList from "../components/music/TrackList";
import EmptyState from "../components/common/EmptyState";

function LikedSongs({
  songs = [],
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
}) {
  const handlePlayAll = () => {
    if (songs.length) {
      onPlay?.(songs[0], songs);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-rose-950/70 via-[#211020] to-[#0c0c14] p-6 sm:p-9">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-rose-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-rose-500 to-pink-700 shadow-2xl shadow-rose-950/30 sm:h-48 sm:w-48">
            <Heart
              size={78}
              fill="white"
              strokeWidth={1.2}
              className="text-white"
            />
          </div>

          <div className="min-w-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-rose-300">
              Your Collection
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Liked Songs
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
              <Music2 size={16} />
              <span>{songs.length} songs</span>
            </div>

            <button
              type="button"
              onClick={handlePlayAll}
              disabled={!songs.length}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-600/20 transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play size={17} fill="currentColor" />
              Play All
            </button>
          </div>
        </div>
      </section>

      {/* Songs */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            Your Favourite Tracks
          </h2>

          <span className="text-xs text-gray-500">
            {songs.length} tracks
          </span>
        </div>

        {songs.length === 0 ? (
          <EmptyState
            title="No liked songs yet"
            description="Tap the heart icon on any song to add it to your favourites."
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <TrackList
              songs={songs}
              current={current}
              playing={playing}
              onPlay={onPlay}
              onLike={onLike}
              isLiked={isLiked}
            />
          </div>
        )}
      </section>
    </div>
  );
}

export default memo(LikedSongs);
