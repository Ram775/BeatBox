
import { useState } from "react";
import Sidebar from "./Sidebar";
import { Menu, Headphones } from "lucide-react";

export default function MainLayout({
  children,
  activeTab,
  setActiveTab,
  likedCount = 0,
  playlists = [],
  onCreatePlaylist,
  onOpenPlaylist,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileSidebar = () => {
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#09090f] text-white">
      <Sidebar
        activeTab={activeTab}
        setTab={setActiveTab}
        likedCount={likedCount}
        playlists={playlists}
        onCreatePlaylist={onCreatePlaylist}
        onOpenPlaylist={onOpenPlaylist}
        mobileOpen={mobileOpen}
        onClose={closeMobileSidebar}
      />

      {/* Main content */}
      <main className="min-h-screen lg:pl-[260px]">
        {/* Mobile header */}
        <div className="sticky top-0 z-30 flex h-[64px] items-center gap-3 border-b border-white/[0.06] bg-[#09090f]/90 px-4 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-xl p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <Menu size={22} />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("Home")}
            className="flex items-center gap-2"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600">
              <Headphones size={18} />
            </div>

            <span className="text-lg font-bold tracking-tight">
              Svara<span className="text-violet-400">.</span>
            </span>
          </button>
        </div>

        {/* Page content */}
        <div className="mx-auto w-full max-w-[1600px] px-4 pb-36 pt-5 sm:px-6 lg:px-10 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
