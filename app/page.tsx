import { AppShell } from "@/components/layout/AppShell";
import { TodayFlowContent } from "@/components/content/TodayFlowContent";
import { isDbConnected } from "@/db/client";

export default async function TodayPage() {
  const dbConnected = isDbConnected();

  return (
    <AppShell>
      <TodayFlowContent dbConnected={dbConnected} />
    </AppShell>
  );
}
