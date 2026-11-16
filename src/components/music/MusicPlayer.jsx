
import { memo } from "react";
import {
  Heart,
  Music2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import PlayerControls from "../player/PlayerControls";
import ProgressBar from "../player/ProgressBar";
import VolumeControl from "../player/VolumeControl";

function MusicPlayer({
  current,
  playing,
  loading = false,
  buffering = false,
  error = null,
  progress = 0,
  duration = 0,
  onPlayPause,
  onPrevious,
  onNext,
  onSeek,
  liked = false,
  onLike,
  volume = 0.7,
  onVolumeChange,
  repeat = false,
  shuffle = false,
  onToggleRepeat,
  onToggleShuffle,
}) {
  if (!current) return null;

  const title = current.name || current.title || "Unknown Track";

  const artist =
    current.artists?.primary
      ?.map((item) => item.name)
      .join(", ") ||
    current.primaryArtists ||
    current.artist ||
    "Unknown Artist";

  const artwork =
    current.image?.[1]?.url ||
    current.image?.[0]?.url ||
    current.image ||
    current.artwork ||
    "";

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.08] bg-[#101018]/95 shadow-[0_-12px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:left-[260px]">
      {/* Progress */}
      <div className="px-3 pt-2 sm:px-5">
        <ProgressBar
          progress={progress}
          duration={duration}
          onSeek={onSeek}
        />
      </div>

      <div className="mx-auto flex min-h-[76px] max-w-[1800px] items-center justify-between gap-2 px-3 pb-3 pt-1 sm:gap-4 sm:px-5 lg:px-7">
        {/* Song information */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:w-[30%]">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white/[0.06] sm:h-14 sm:w-14">
            {artwork ? (
              <img
                src={artwork}
                alt={title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gray-500">
                <Music2 size={22} />
              </div>
            )}

            {buffering && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                <Loader2
                  size={19}
                  className="animate-spin text-violet-300"
                />
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white sm:text-sm">
              {title}
            </p>

            <p className="mt-1 truncate text-[10px] text-gray-500 sm:text-xs">
              {artist}
            </p>

            {error && (
              <p className="mt-1 flex items-center gap-1 truncate text-[10px] text-red-400">
                <AlertCircle size={11} />
                Playback error
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onLike}
            aria-label={liked ? "Unlike song" : "Like song"}
            className={`shrink-0 rounded-full p-2 transition ${
              liked
                ? "text-rose-400"
                : "text-gray-500 hover:text-rose-400"
            }`}
          >
            <Heart
              size={17}
              fill={liked ? "currentColor" : "none"}
            />
          </button>
        </div>

        {/* Playback controls */}
        <div className="flex shrink-0 items-center justify-center lg:w-[40%]">
          <PlayerControls
            playing={playing}
            loading={loading}
            onPlayPause={onPlayPause}
            onPrevious={onPrevious}
            onNext={onNext}
            repeat={repeat}
            shuffle={shuffle}
            onToggleRepeat={onToggleRepeat}
            onToggleShuffle={onToggleShuffle}
          />
        </div>

        {/* Volume */}
        <div className="hidden items-center justify-end lg:flex lg:w-[30%]">
          <VolumeControl
            volume={volume}
            onVolumeChange={onVolumeChange}
          />
        </div>
      </div>
    </footer>
  );
}

export default memo(MusicPlayer);
