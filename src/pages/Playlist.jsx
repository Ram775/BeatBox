
import { memo } from "react";
import { Music2, ListMusic, Trash2, Play, Clock3 } from "lucide-react";
import TrackList from "../components/music/TrackList";
import EmptyState from "../components/common/EmptyState";

function Playlist({
  playlist,
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
  onRemoveSong,
}) {
  if (!playlist) {
    return (
      <EmptyState
        title="Playlist not found"
        description="Select a playlist from your library."
      />
    );
  }

  const songs = playlist.songs || [];

  const handlePlayAll = () => {
    if (songs.length) {
      onPlay?.(songs[0], songs);
    }
  };

  return (
    <div className="space-y-8">
      {/* Playlist hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-violet-950/70 via-[#171126] to-[#0c0c14] p-6 sm:p-9">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/30 to-fuchsia-500/10 shadow-2xl sm:h-48 sm:w-48">
            <ListMusic
              size={76}
              strokeWidth={1.2}
              className="text-violet-200"
            />
          </div>

          <div className="min-w-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
              Your Playlist
            </p>

            <h1 className="break-words text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {playlist.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
              <Music2 size={16} />
              <span>{songs.length} songs</span>
            </div>

            <button
              type="button"
              onClick={handlePlayAll}
              disabled={!songs.length}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play size={17} fill="currentColor" />
              Play All
            </button>
          </div>
        </div>
      </section>

      {/* Playlist songs */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            Playlist Songs
          </h2>

          <span className="text-xs text-gray-500">
            {songs.length} tracks
          </span>
        </div>

        {songs.length === 0 ? (
          <EmptyState
            title="Your playlist is empty"
            description="Add songs to this playlist to see them here."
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

            {onRemoveSong && (
              <div className="border-t border-white/[0.06] px-4 py-3">
                <p className="text-xs text-gray-500">
                  To remove a song, use the remove action below.
                </p>

                <div className="mt-3 space-y-2">
                  {songs.map((song) => (
                    <div
                      key={song.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <p className="min-w-0 truncate text-xs text-gray-400">
                        {song.name || song.title || "Unknown Song"}
                      </p>

                      <button
                        type="button"
                        onClick={() => onRemoveSong(song.id)}
                        title="Remove from playlist"
                        aria-label={`Remove ${song.name || song.title || "song"}`}
                        className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default memo(Playlist);
