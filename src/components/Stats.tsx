"use client";
import { SparklesCore } from "./ui/sparkles";

const stats = [
  { value: '99.99', suffix: '%', label: 'Uptime SLA' },
  { value: '50', suffix: 'ms', label: 'Avg. Response Time' },
  { value: '10', suffix: 'M+', label: 'API Calls / Day' },
  { value: '2,500', suffix: '+', label: 'Enterprise Clients' },
];

export default function Stats() {
  return (
    <section className="h-160 relative w-full bg-black flex flex-col items-center justify-center overflow-hidden border-y border-white/10">
      <div className="w-full absolute inset-0 h-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
          speed={1}
        />
      </div>
      
      <div className="relative z-20 flex flex-col items-center">
        <h1 className="md:text-7xl text-4xl lg:text-8xl font-bold text-center text-white mb-12 tracking-tight">
          We Work for You
        </h1>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 max-w-7xl px-6">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="text-3xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
                <span className="text-blue-500 text-xl md:text-2xl ml-1">{stat.suffix}</span>
              </div>
              <div className="text-sm md:text-base text-zinc-400 font-medium uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Radial Gradient to prevent sharp edges */}
      <div className="absolute inset-0 w-full h-full bg-black mask-[radial-gradient(ellipse_at_center,transparent_20%,black)] pointer-events-none"></div>
    </section>
  );
}
