import { AppShell } from "@/components/layout/AppShell";
import { ArchiveContent } from "@/components/content/ArchiveContent";

export default async function ArchivePage() {
  return (
    <AppShell>
      <ArchiveContent />
    </AppShell>
  );
}
