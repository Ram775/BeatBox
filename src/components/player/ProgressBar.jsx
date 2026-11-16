
import { memo } from "react";

function formatTime(seconds) {
  const value = Number(seconds);

  if (!Number.isFinite(value) || value < 0) {
    return "0:00";
  }

  const minutes = Math.floor(value / 60);
  const remainingSeconds = Math.floor(value % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function ProgressBar({
  progress = 0,
  duration = 0,
  onSeek,
}) {
  const safeDuration = Math.max(0, Number(duration) || 0);
  const safeProgress = Math.min(
    safeDuration,
    Math.max(0, Number(progress) || 0)
  );

  const percentage =
    safeDuration > 0
      ? (safeProgress / safeDuration) * 100
      : 0;

  const handleSeek = (event) => {
    onSeek?.(Number(event.target.value));
  };

  return (
    <div className="group flex w-full items-center gap-2 sm:gap-3">
      <span className="w-9 shrink-0 text-right text-[10px] tabular-nums text-gray-500">
        {formatTime(safeProgress)}
      </span>

      <div className="relative flex flex-1 items-center">
        <input
          type="range"
          min={0}
          max={safeDuration || 1}
          step={1}
          value={safeProgress}
          onChange={handleSeek}
          disabled={!safeDuration}
          aria-label="Seek playback position"
          className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-violet-500 transition-all group-hover:h-1.5 disabled:cursor-not-allowed"
          style={{
            background: `linear-gradient(to right, #a78bfa ${percentage}%, rgba(255,255,255,0.12) ${percentage}%)`,
          }}
        />
      </div>

      <span className="w-9 shrink-0 text-[10px] tabular-nums text-gray-500">
        {formatTime(safeDuration)}
      </span>
    </div>
  );
}

export default memo(ProgressBar);
