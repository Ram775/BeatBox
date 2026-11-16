
import { memo } from "react";
import { Compass, LoaderCircle, AlertCircle, Music2 } from "lucide-react";

import TrackList from "../components/music/TrackList";
import EmptyState from "../components/common/EmptyState";

function Discover({
  songs = [],
  onPlay,
  current,
  playing,
  loading = false,
  error = "",
}) {
  return (
    <section className="min-h-[70vh] px-4 pb-32 pt-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-purple-400">
            <Compass size={17} />
            Explore Music
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Discover
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Explore music and find something new to listen to.
          </p>
        </div>

        {loading && (
          <div className="flex min-h-52 flex-col items-center justify-center gap-4">
            <LoaderCircle
              size={34}
              className="animate-spin text-purple-400"
            />
            <p className="text-sm text-white/50">
              Discovering music...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/10 p-5">
            <AlertCircle
              size={21}
              className="mt-0.5 shrink-0 text-red-400"
            />
            <div>
              <h3 className="font-semibold text-white">
                Unable to load music
              </h3>
              <p className="mt-1 text-sm text-white/60">
                {error}
              </p>
            </div>
          </div>
        )}

        {!loading && !error && songs.length > 0 && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Recommended for you
                </h2>
                <p className="mt-1 text-xs text-white/40">
                  Popular music to explore
                </p>
              </div>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50">
                {songs.length} tracks
              </span>
            </div>

            <TrackList
              songs={songs}
              current={current}
              playing={playing}
              onPlay={onPlay}
            />
          </>
        )}

        {!loading && !error && songs.length === 0 && (
          <EmptyState
            icon={Music2}
            title="No music available"
            description="We couldn't find music to display right now. Please try again later."
          />
        )}
      </div>
    </section>
  );
}

export default memo(Discover);
