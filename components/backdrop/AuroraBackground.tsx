export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.08),_transparent_60%)]" />
      <div className="aurora" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(5,6,10,0)_0%,_rgba(5,6,10,0.6)_70%,_rgba(5,6,10,0.95)_100%)]" />
    </div>
  );
}
