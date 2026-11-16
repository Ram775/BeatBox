
import { memo } from "react";
import {
  TrendingUp,
  LoaderCircle,
  AlertCircle,
  Music2,
  ArrowRight,
} from "lucide-react";

import TrackList from "../music/TrackList";

function TrendingSection({
  songs = [],
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
  loading = false,
  error = "",
  onViewAll,
}) {
  return (
    <section className="w-full">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-400">
            <TrendingUp size={17} />
            Trending Now
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Popular Tracks
          </h2>

          <p className="mt-2 text-sm text-white/45">
            Music everyone is listening to.
          </p>
        </div>

        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="group mb-1 inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white/70 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white"
          >
            View All
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        )}
      </div>

      {loading && (
        <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02]">
          <LoaderCircle
            size={28}
            className="animate-spin text-purple-400"
          />
          <p className="text-sm text-white/45">
            Loading trending tracks...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/10 p-5">
          <AlertCircle
            size={20}
            className="mt-0.5 shrink-0 text-red-400"
          />
          <div>
            <h3 className="font-semibold text-white">
              Couldn't load trending music
            </h3>
            <p className="mt-1 text-sm text-white/55">
              {error}
            </p>
          </div>
        </div>
      )}

      {!loading && !error && songs.length > 0 && (
        <TrackList
          songs={songs}
          current={current}
          playing={playing}
          onPlay={onPlay}
          onLike={onLike}
          isLiked={isLiked}
        />
      )}

      {!loading && !error && songs.length === 0 && (
        <div className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-white/5 bg-white/[0.02] px-5 text-center">
          <Music2 size={28} className="mb-3 text-white/25" />
          <h3 className="font-semibold text-white">
            No tracks available
          </h3>
          <p className="mt-1 text-sm text-white/40">
            Trending songs will appear here when available.
          </p>
        </div>
      )}
    </section>
  );
}

export default memo(TrendingSection);
