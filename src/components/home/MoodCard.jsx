
import { memo } from "react";
import { ArrowUpRight, Play } from "lucide-react";

function MoodCard({
  title,
  subtitle,
  icon: Icon,
  color = "from-purple-500/20 to-indigo-500/5",
  active = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group relative flex min-h-[150px] w-full flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-white/20 ${color} ${
        active
          ? "border-purple-400/60 ring-1 ring-purple-400/30"
          : "border-white/10"
      }`}
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/5 blur-2xl transition group-hover:bg-white/10" />

      <div className="relative flex items-start justify-between">
        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/20 text-white">
            <Icon size={21} />
          </div>
        )}

        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/60 transition group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="relative mt-6 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-white">
            {title}
          </h3>

          {subtitle && (
            <p className="mt-1 text-xs text-white/50">
              {subtitle}
            </p>
          )}
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#171126] opacity-0 shadow-lg transition group-hover:opacity-100">
          <Play size={15} fill="currentColor" />
        </span>
      </div>
    </button>
  );
}

export default memo(MoodCard);
