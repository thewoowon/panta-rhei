import { AppShell } from "@/components/layout/AppShell";
import { WriteContent } from "@/components/content/WriteContent";

export default async function WritePage() {
  return (
    <AppShell>
      <WriteContent />
    </AppShell>
  );
}
