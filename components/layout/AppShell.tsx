import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { MobileHeader } from "./MobileHeader";
import { NoiseOverlay } from "@/components/visual/NoiseOverlay";
import { ScanlineOverlay } from "@/components/visual/ScanlineOverlay";
import { StaticCosmicBackground } from "@/components/visual/StaticCosmicBackground";
import { CosmicBackgroundLoader } from "@/components/visual/CosmicBackgroundLoader";

interface AppShellProps {
  children: React.ReactNode;
  lastSyncedAt?: Date | null;
}

export function AppShell({ children, lastSyncedAt }: AppShellProps) {
  return (
    <>
      <div className="hidden lg:block">
        <CosmicBackgroundLoader />
      </div>
      <StaticCosmicBackground />
      <NoiseOverlay />
      <ScanlineOverlay />

      <div className="relative flex h-dvh overflow-hidden">
        {/* Sidebar — desktop only */}
        <div className="hidden lg:flex">
          <Sidebar />
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          {/* Header — desktop only */}
          <div className="hidden lg:block">
            <Header lastSyncedAt={lastSyncedAt} />
          </div>

          {/* Mobile header */}
          <div className="lg:hidden">
            <MobileHeader />
          </div>

          {/* Shared content — rendered once */}
          <main className="flex-1 overflow-y-auto">
            <div className="min-h-full p-4 pb-24 lg:p-6 lg:pb-6">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile nav — fixed, outside scroll container */}
      <MobileNav />
    </>
  );
}
