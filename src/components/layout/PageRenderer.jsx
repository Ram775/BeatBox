
import { memo } from "react";
import Home from "../../pages/Home";
import Discover from "../../pages/Discover";
import SearchPage from "../../pages/Search";
import LikedSongs from "../../pages/LikedSongs";
import Playlist from "../../pages/Playlist";

function PageRenderer({ tab, app }) {
  const {
    player,
    library,
    music,
    query,
    selectedPlaylist,
    playSong,
    handleSearch,
    setActiveTab,
    removeSongFromPlaylist,
  } = app;

  const common = {
    current: player.current,
    playing: player.playing,
    onPlay: playSong,
    onLike: library.toggleLike,
    isLiked: library.isLiked,
  };

  switch (tab) {
    case "Discover":
      return (
        <Discover
          songs={music.songs}
          loading={music.trendingLoading}
          error={music.trendingError}
          {...common}
        />
      );

    case "Search":
      return (
        <SearchPage
          query={query}
          songs={music.searchResults}
          loading={music.loading}
          error={music.error}
          hasMore={music.hasMore}
          loadingMore={music.loadingMore}
          onLoadMore={music.loadMoreSearchResults}
          {...common}
        />
      );

    case "Liked Songs":
      return (
        <LikedSongs
          songs={library.likedSongs}
          {...common}
        />
      );

    case "Playlist":
      return (
        <Playlist
          playlist={selectedPlaylist}
          onRemoveSong={(songId) =>
            removeSongFromPlaylist(selectedPlaylist?.id, songId)
          }
          {...common}
        />
      );

    default:
      return (
        <Home
          songs={music.songs}
          loading={music.trendingLoading}
          error={music.trendingError}
          onMoodSelect={handleSearch}
          onViewAll={() => setActiveTab("Search")}
          {...common}
        />
      );
  }
}

export default memo(PageRenderer);
