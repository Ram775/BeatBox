
import { memo } from "react";
import { ArrowRight } from "lucide-react";

function SectionHeader({
  title,
  subtitle,
  actionLabel = "View All",
  onAction,
  icon: Icon,
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {Icon && (
            <Icon
              size={17}
              className="shrink-0 text-purple-400"
            />
          )}

          <h2 className="truncate text-xl font-bold tracking-tight text-white sm:text-2xl">
            {title}
          </h2>
        </div>

        {subtitle && (
          <p className="mt-2 text-sm text-white/45">
            {subtitle}
          </p>
        )}
      </div>

      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white/65 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white"
        >
          {actionLabel}

          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      )}
    </div>
  );
}

export default memo(SectionHeader);
