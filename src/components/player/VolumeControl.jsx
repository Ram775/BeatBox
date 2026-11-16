
import { memo, useState } from "react";
import {
  Volume,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";

function VolumeControl({
  volume = 0.7,
  onVolumeChange,
}) {
  const [previousVolume, setPreviousVolume] = useState(0.7);

  const safeVolume = Math.max(
    0,
    Math.min(1, Number(volume) || 0)
  );

  const handleVolumeChange = (event) => {
    const value = Number(event.target.value);

    if (value > 0) {
      setPreviousVolume(value);
    }

    onVolumeChange?.(value);
  };

  const toggleMute = () => {
    if (safeVolume > 0) {
      setPreviousVolume(safeVolume);
      onVolumeChange?.(0);
    } else {
      onVolumeChange?.(previousVolume || 0.7);
    }
  };

  const VolumeIcon =
    safeVolume === 0
      ? VolumeX
      : safeVolume < 0.35
        ? Volume
        : safeVolume < 0.7
          ? Volume1
          : Volume2;

  return (
    <div className="flex w-36 items-center gap-3">
      <button
        type="button"
        onClick={toggleMute}
        aria-label={safeVolume === 0 ? "Unmute" : "Mute"}
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/[0.06] hover:text-white"
      >
        <VolumeIcon size={19} />
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={safeVolume}
        onChange={handleVolumeChange}
        aria-label="Volume"
        className="h-1 w-full cursor-pointer appearance-none rounded-full accent-violet-500"
        style={{
          background: `linear-gradient(to right, #a78bfa ${safeVolume * 100}%, rgba(255,255,255,0.12) ${safeVolume * 100}%)`,
        }}
      />

      <span className="w-8 text-right text-[10px] tabular-nums text-gray-500">
        {Math.round(safeVolume * 100)}%
      </span>
    </div>
  );
}

export default memo(VolumeControl);
