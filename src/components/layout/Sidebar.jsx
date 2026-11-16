
import { memo, useState } from "react";
import {
  Home,
  Compass,
  Heart,
  Plus,
  Music2,
  Headphones,
  X,
  ListMusic,
} from "lucide-react";

const navigation = [
  { name: "Home", icon: Home },
  { name: "Discover", icon: Compass },
  { name: "Liked Songs", icon: Heart },
];

function Sidebar({
  activeTab,
  setTab,
  likedCount = 0,
  playlists = [],
  onCreatePlaylist,
  onOpenPlaylist,
  mobileOpen = false,
  onClose,
}) {
  const [creating, setCreating] = useState(false);
  const [playlistName, setPlaylistName] = useState("");

  const handleCreatePlaylist = (event) => {
    event.preventDefault();

    const name = playlistName.trim();
    if (!name) return;

    onCreatePlaylist?.(name);
    setPlaylistName("");
    setCreating(false);
    onClose?.();
  };

  const handleNavigation = (name) => {
    setTab?.(name);
    onClose?.();
  };

  const handlePlaylistClick = (playlist) => {
    if (onOpenPlaylist) {
      onOpenPlaylist(playlist);
    } else {
      setTab?.("Playlist");
    }

    onClose?.();
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col
          border-r border-white/[0.07] bg-[#0b0b12]
          transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Brand */}
        <div className="flex h-[76px] shrink-0 items-center justify-between px-6">
          <button
            type="button"
            onClick={() => handleNavigation("Home")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/20">
              <Headphones size={22} className="text-white" />
            </div>

            <span className="text-xl font-bold tracking-tight text-white">
              Svara<span className="text-violet-400">.</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Main navigation */}
        <div className="px-4 pt-5">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
            Menu
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.name)}
                  className={`
                    flex w-full items-center gap-3 rounded-xl px-3 py-3
                    text-sm font-medium transition-all
                    ${
                      active
                        ? "bg-violet-500/15 text-violet-300"
                        : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                    }
                  `}
                >
                  <Icon
                    size={19}
                    className={active ? "text-violet-400" : ""}
                  />

                  <span>{item.name}</span>

                  {item.name === "Liked Songs" && likedCount > 0 && (
                    <span className="ml-auto rounded-full bg-white/[0.07] px-2 py-0.5 text-xs text-gray-300">
                      {likedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Library */}
        <div className="mt-9 flex min-h-0 flex-1 flex-col px-4">
          <div className="mb-3 flex items-center justify-between px-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
              Your Library
            </p>

            <button
              type="button"
              onClick={() => setCreating((value) => !value)}
              aria-label="Create playlist"
              className="rounded-lg p-1.5 text-gray-400 transition hover:bg-violet-500/15 hover:text-violet-300"
            >
              <Plus size={19} />
            </button>
          </div>

          {/* Create playlist form */}
          {creating && (
            <form
              onSubmit={handleCreatePlaylist}
              className="mb-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
            >
              <input
                autoFocus
                value={playlistName}
                onChange={(event) => setPlaylistName(event.target.value)}
                placeholder="Playlist name..."
                maxLength={50}
                className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-600 focus:border-violet-500"
              />

              <div className="mt-3 flex gap-2">
                <button
                  type="submit"
                  disabled={!playlistName.trim()}
                  className="flex-1 rounded-lg bg-violet-600 py-2 text-xs font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Create
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCreating(false);
                    setPlaylistName("");
                  }}
                  className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-gray-300 hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Playlist list */}
          <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pb-5">
            {playlists.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/[0.08] px-4 py-6 text-center">
                <ListMusic
                  size={25}
                  className="mx-auto mb-2 text-gray-600"
                />

                <p className="text-xs font-medium text-gray-400">
                  No playlists yet
                </p>

                <p className="mt-1 text-[11px] text-gray-600">
                  Create your first playlist
                </p>
              </div>
            ) : (
              playlists.map((playlist) => {
                const active =
                  activeTab === "Playlist" &&
                  playlist.id === playlists.find(
                    (item) => item.id === playlist.id
                  )?.id;

                return (
                  <button
                    key={playlist.id}
                    type="button"
                    onClick={() => handlePlaylistClick(playlist)}
                    className={`
                      flex w-full items-center gap-3 rounded-xl px-3 py-2.5
                      text-left transition-all
                      ${
                        active
                          ? "bg-violet-500/15 text-violet-300"
                          : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                      }
                    `}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]">
                      <Music2 size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {playlist.name}
                      </p>

                      <p className="mt-0.5 text-[10px] text-gray-500">
                        {playlist.songs?.length || 0} songs
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Bottom card */}
        <div className="shrink-0 p-4">
          <div className="rounded-2xl border border-violet-400/10 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/[0.04] p-4">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20">
              <Headphones size={18} className="text-violet-300" />
            </div>

            <p className="text-sm font-semibold text-white">
              Music for your mood
            </p>

            <p className="mt-1 text-xs leading-relaxed text-gray-400">
              Discover songs and create your own collection.
            </p>
          </div>

          <p className="mt-4 text-center text-[10px] text-gray-600">
            Svara Music Player
          </p>
        </div>
      </aside>
    </>
  );
}

export default memo(Sidebar);
