
import { memo } from "react";
import TrackRow from "./TrackRow";

function TrackList({
  songs = [],
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
}) {
  if (!songs.length) return null;

  return (
    <div className="w-full divide-y divide-white/[0.06]">
      {songs.map((song, index) => (
        <TrackRow
          key={song.id || `${song.name || song.title}-${index}`}
          song={song}
          index={index}
          current={current}
          playing={playing}
          onPlay={() => onPlay?.(song, songs)}
          onLike={onLike}
          isLiked={isLiked}
        />
      ))}
    </div>
  );
}

export default memo(TrackList);
