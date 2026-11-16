
import useSvaraApp from "./hooks/useSvaraApp";
import MainLayout from "./components/layout/MainLayout";
import Header from "./components/layout/Header";
import PageRenderer from "./components/layout/PageRenderer";
import MusicPlayer from "./components/music/MusicPlayer";

export default function App() {
  const app = useSvaraApp();

  const {
    activeTab,
    setActiveTab,
    query,
    setQuery,
    handleSearch,
    library,
    player,
    playPrevious,
    playNext,
    volume,
    changeVolume,
    openPlaylist,
  } = app;

  const currentSong = player.current;

  return (
    <MainLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      likedCount={library.likedSongs.length}
      playlists={library.playlists}
      onCreatePlaylist={library.createPlaylist}
      onOpenPlaylist={openPlaylist}
    >
      <div className="relative min-h-screen">
        <div className="relative z-10">
          <Header
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
          />

          <PageRenderer tab={activeTab} app={app} />
        </div>

        <MusicPlayer
          current={currentSong}
          playing={player.playing}
          loading={player.loading}
          buffering={player.buffering}
          error={player.error}
          progress={player.progress}
          duration={player.duration}
          onPlayPause={player.togglePlayPause}
          onPrevious={playPrevious}
          onNext={playNext}
          onSeek={player.seek}
          liked={library.isLiked(currentSong)}
          onLike={() => library.toggleLike(currentSong)}
          volume={volume}
          onVolumeChange={changeVolume}
          repeat={player.repeat}
          shuffle={player.shuffle}
          onToggleRepeat={player.toggleRepeat}
          onToggleShuffle={player.toggleShuffle}
        />
      </div>
    </MainLayout>
  );
}
