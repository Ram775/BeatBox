
import { memo } from "react";
import { Play, Headphones, Sparkles } from "lucide-react";

function HeroSection({ songs = [], onPlay }) {
  const featuredSong = songs[0];

  return (
    <section className="relative isolate min-h-[300px] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#30205e] via-[#191333] to-[#10101c] px-6 py-9 sm:min-h-[340px] sm:px-10 sm:py-12">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-purple-500/20 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-[90px]" />

      <div className="relative z-10 flex min-h-[220px] flex-col justify-center sm:min-h-[240px]">
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-purple-300/20 bg-purple-300/10 px-3 py-1.5 text-xs font-semibold text-purple-200">
          <Sparkles size={14} />
          YOUR MUSIC, YOUR MOMENT
        </div>

        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Feel every
          <span className="block bg-gradient-to-r from-purple-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
            beat.
          </span>
        </h1>

        <p className="mt-4 max-w-md text-sm leading-6 text-white/60 sm:text-base">
          Discover your sound, explore new favourites and make every moment yours.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => featuredSong && onPlay?.(featuredSong, songs)}
            disabled={!featuredSong}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#171126] shadow-lg shadow-black/20 transition hover:scale-[1.03] hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play size={17} fill="currentColor" />
            Start Listening
          </button>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-white/65">
            <Headphones size={16} />
            Discover your vibe
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-12 top-1/2 hidden -translate-y-1/2 sm:block lg:right-10">
        <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#443078] to-[#151020] shadow-2xl shadow-black/40 lg:h-64 lg:w-64">
          <div className="absolute inset-3 rounded-full border border-white/10" />
          <div className="absolute inset-7 rounded-full border border-white/10" />
          <div className="absolute inset-12 rounded-full border border-white/10" />
          <div className="absolute inset-[38%] rounded-full bg-gradient-to-br from-fuchsia-300 to-purple-500 shadow-lg shadow-purple-500/40" />
          <div className="absolute h-2 w-2 rounded-full bg-white/80" />
        </div>
      </div>
    </section>
  );
}

export default memo(HeroSection);
