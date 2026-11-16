
import { memo } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Loader2,
} from "lucide-react";

function PlayerControls({
  playing,
  loading = false,
  onPlayPause,
  onPrevious,
  onNext,
  repeat = false,
  shuffle = false,
  onToggleRepeat,
  onToggleShuffle,
}) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5">
      {/* Shuffle */}
      <button
        type="button"
        onClick={onToggleShuffle}
        aria-label="Toggle shuffle"
        aria-pressed={shuffle}
        className={`hidden rounded-full p-2 transition sm:block ${
          shuffle
            ? "text-violet-400"
            : "text-gray-500 hover:text-white"
        }`}
      >
        <Shuffle size={17} />
      </button>

      {/* Previous */}
      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous song"
        className="rounded-full p-2 text-gray-300 transition hover:scale-110 hover:text-white"
      >
        <SkipBack size={20} fill="currentColor" />
      </button>

      {/* Play / Pause */}
      <button
        type="button"
        onClick={onPlayPause}
        disabled={loading}
        aria-label={playing ? "Pause" : "Play"}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 hover:bg-violet-100 disabled:cursor-wait disabled:opacity-70 sm:h-11 sm:w-11"
      >
        {loading ? (
          <Loader2 size={21} className="animate-spin" />
        ) : playing ? (
          <Pause size={21} fill="currentColor" />
        ) : (
          <Play size={21} fill="currentColor" className="ml-0.5" />
        )}
      </button>

      {/* Next */}
      <button
        type="button"
        onClick={onNext}
        aria-label="Next song"
        className="rounded-full p-2 text-gray-300 transition hover:scale-110 hover:text-white"
      >
        <SkipForward size={20} fill="currentColor" />
      </button>

      {/* Repeat */}
      <button
        type="button"
        onClick={onToggleRepeat}
        aria-label="Toggle repeat"
        aria-pressed={repeat}
        className={`hidden rounded-full p-2 transition sm:block ${
          repeat
            ? "text-violet-400"
            : "text-gray-500 hover:text-white"
        }`}
      >
        <Repeat size={17} />
      </button>
    </div>
  );
}

export default memo(PlayerControls);
