import { AppShell } from "@/components/layout/AppShell";
import { SourcesContent } from "@/components/content/SourcesContent";
import { isDbConnected } from "@/db/client";
import { initialSources } from "@/config/sources";

export default async function SourcesPage() {
  const dbConnected = isDbConnected();

  return (
    <AppShell>
      <SourcesContent dbConnected={dbConnected} seedSources={initialSources} />
    </AppShell>
  );
}
