
import { memo, useState } from "react";
import {
  Coffee,
  Zap,
  Heart,
  Brain,
  Sparkles,
} from "lucide-react";

const moods = [
  {
    name: "Chill",
    subtitle: "Relax & unwind",
    icon: Coffee,
    color: "from-blue-500/20 to-cyan-500/5",
    accent: "text-cyan-300",
    query: "Chill Hindi songs",
  },
  {
    name: "Energetic",
    subtitle: "Feel the energy",
    icon: Zap,
    color: "from-orange-500/20 to-amber-500/5",
    accent: "text-orange-300",
    query: "Energetic Bollywood songs",
  },
  {
    name: "Romantic",
    subtitle: "Made for love",
    icon: Heart,
    color: "from-pink-500/20 to-rose-500/5",
    accent: "text-pink-300",
    query: "Romantic Hindi songs",
  },
  {
    name: "Focus",
    subtitle: "Stay in the zone",
    icon: Brain,
    color: "from-purple-500/20 to-indigo-500/5",
    accent: "text-purple-300",
    query: "Focus instrumental music",
  },
];

function MoodSection({ onMoodSelect }) {
  const [activeMood, setActiveMood] = useState("");

  const handleMoodClick = (mood) => {
    setActiveMood(mood.name);
    onMoodSelect?.(mood.query);
  };

  return (
    <section className="w-full">
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-purple-400">
          <Sparkles size={16} />
          Choose your vibe
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Music for every mood
        </h2>

        <p className="mt-2 text-sm text-white/45">
          Pick a mood and discover your next favourite track.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {moods.map((mood) => {
          const Icon = mood.icon;
          const active = activeMood === mood.name;

          return (
            <button
              key={mood.name}
              type="button"
              onClick={() => handleMoodClick(mood)}
              aria-pressed={active}
              className={`group relative min-h-[145px] overflow-hidden rounded-2xl border bg-gradient-to-br p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:min-h-[165px] sm:p-5 ${
                mood.color
              } ${
                active
                  ? "border-purple-400/60 ring-1 ring-purple-400/30"
                  : "border-white/10"
              }`}
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/5 blur-2xl transition group-hover:bg-white/10" />

              <div className="relative flex h-full flex-col justify-between gap-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/20 ${mood.accent}`}>
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {mood.name}
                  </h3>

                  <p className="mt-1 text-xs text-white/45">
                    {mood.subtitle}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default memo(MoodSection);
