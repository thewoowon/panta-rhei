export function StaticCosmicBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.22),transparent_32%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_50%_85%,rgba(94,234,212,0.10),transparent_38%)]" />
      <div className="absolute inset-0 grid-layer" />
    </div>
  );
}
