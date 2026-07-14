export function GradientMesh() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_35%,transparent_100%)]" />

      <div className="animate-float absolute -top-32 left-[10%] h-[420px] w-[420px] rounded-full bg-brand/25 blur-[120px]" />
      <div
        className="animate-float-slow absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-brand-violet/20 blur-[130px]"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="animate-float absolute bottom-[-10%] left-[5%] h-[420px] w-[420px] rounded-full bg-brand-cyan/15 blur-[130px]"
        style={{ animationDelay: "-2.5s" }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,transparent_0%,var(--background)_70%)]" />
    </div>
  );
}

export function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="noise-overlay pointer-events-none fixed inset-0 z-40 opacity-[0.035] mix-blend-overlay"
    />
  );
}
