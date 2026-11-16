
import { memo } from "react";
import {
  Play,
  Pause,
  Heart,
  Music2,
} from "lucide-react";

function TrackRow({
  song,
  index = 0,
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
}) {
  if (!song) return null;

  const isCurrent = current?.id === song.id;
  const liked = Boolean(isLiked?.(song));

  const title = song.name || song.title || "Unknown Track";

  const artist =
    song.artists?.primary
      ?.map((artist) => artist.name)
      .join(", ") ||
    song.primaryArtists ||
    song.artist ||
    "Unknown Artist";

  const artwork =
    song.image?.[1]?.url ||
    song.image?.[0]?.url ||
    song.image ||
    song.artwork ||
    "";

  const duration = song.duration
    ? `${Math.floor(Number(song.duration) / 60)}:${String(
        Math.floor(Number(song.duration) % 60)
      ).padStart(2, "0")}`
    : "--:--";

  const handleLike = (event) => {
    event.stopPropagation();
    onLike?.(song);
  };

  return (
    <div
      className={`
        group flex items-center gap-3 px-3 py-3
        transition-colors sm:gap-4 sm:px-4
        ${
          isCurrent
            ? "bg-violet-500/[0.08]"
            : "hover:bg-white/[0.035]"
        }
      `}
    >
      {/* Index / Play */}
      <button
        type="button"
        onClick={() => onPlay?.(song)}
        aria-label={isCurrent && playing ? "Pause song" : "Play song"}
        className="flex h-9 w-7 shrink-0 items-center justify-center text-gray-500 transition hover:text-white"
      >
        {isCurrent && playing ? (
          <Pause size={19} fill="currentColor" />
        ) : (
          <>
            <span className="text-xs group-hover:hidden">
              {String(index + 1).padStart(2, "0")}
            </span>

            <Play
              size={18}
              fill="currentColor"
              className="hidden group-hover:block"
            />
          </>
        )}
      </button>

      {/* Artwork */}
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white/[0.06] sm:h-12 sm:w-12">
        {artwork ? (
          <img
            src={artwork}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-500">
            <Music2 size={20} />
          </div>
        )}

        {isCurrent && playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45">
            <div className="flex h-4 items-end gap-[3px]">
              <span className="h-2 w-[3px] animate-pulse rounded-full bg-violet-400" />
              <span className="h-4 w-[3px] animate-pulse rounded-full bg-violet-400 [animation-delay:150ms]" />
              <span className="h-3 w-[3px] animate-pulse rounded-full bg-violet-400 [animation-delay:300ms]" />
            </div>
          </div>
        )}
      </div>

      {/* Song details */}
      <button
        type="button"
        onClick={() => onPlay?.(song)}
        className="min-w-0 flex-1 text-left"
      >
        <p
          className={`truncate text-sm font-semibold ${
            isCurrent ? "text-violet-300" : "text-white"
          }`}
        >
          {title}
        </p>

        <p className="mt-1 truncate text-xs text-gray-500">
          {artist}
        </p>
      </button>

      {/* Like */}
      <button
        type="button"
        onClick={handleLike}
        aria-label={liked ? "Unlike song" : "Like song"}
        className={`shrink-0 rounded-full p-2 transition ${
          liked
            ? "text-rose-400"
            : "text-gray-600 opacity-100 hover:text-rose-400 sm:opacity-0 sm:group-hover:opacity-100"
        }`}
      >
        <Heart
          size={17}
          fill={liked ? "currentColor" : "none"}
        />
      </button>

      {/* Duration */}
      <span className="w-12 shrink-0 text-right text-xs tabular-nums text-gray-500">
        {duration}
      </span>
    </div>
  );
}

export default memo(TrackRow);
