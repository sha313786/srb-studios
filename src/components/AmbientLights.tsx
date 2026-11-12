"use client";

export default function AmbientLights() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Top Center Ambient Halo */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-gold/10 blur-[160px] animate-pulse" />

      {/* Right Lateral Spotlight */}
      <div className="absolute top-[35%] -right-[15%] w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[180px] animate-float" />

      {/* Left Bottom Spotlight */}
      <div className="absolute top-[65%] -left-[10%] w-[550px] h-[550px] rounded-full bg-gold/8 blur-[170px]" />
    </div>
  );
}
