export function ScanlineOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden opacity-[0.02]"
    >
      <div
        className="absolute inset-x-0 h-full w-full animate-scan bg-linear-to-b from-transparent via-white to-transparent"
        style={{ height: "40%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
        }}
      />
    </div>
  );
}
