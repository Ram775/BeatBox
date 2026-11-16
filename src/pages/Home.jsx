
import { memo } from "react";

import HeroSection from "../components/home/HeroSection";
import MoodSection from "../components/home/MoodSection";
import TrendingSection from "../components/home/TrendingSection";

function Home({
  songs = [],
  current,
  playing,
  onPlay,
  onLike,
  isLiked,
  onMoodSelect,
  onViewAll,
  loading = false,
  error = "",
}) {
  const common = {
    current,
    playing,
    onPlay,
    onLike,
    isLiked,
  };

  return (
    <div className="min-h-screen space-y-10 px-4 pb-32 pt-6 sm:space-y-12 sm:px-6 sm:pt-8 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-12">
        <HeroSection
          songs={songs}
          onPlay={onPlay}
        />

        <MoodSection
          onMoodSelect={onMoodSelect}
        />

        <TrendingSection
          songs={songs}
          {...common}
          loading={loading}
          error={error}
          onViewAll={onViewAll}
        />
      </div>
    </div>
  );
}

export default memo(Home);
