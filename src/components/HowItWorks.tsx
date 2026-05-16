"use client";
import { ContainerScroll } from "./ui/container-scroll-animation";
import { Layers, Settings, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Connect Your Stack",
    description: "Integrate with your existing tools in minutes. GitHub, GitLab, Bitbucket, Slack, Jira.",
    icon: <Layers className="w-6 h-6 text-blue-500" />,
  },
  {
    title: "Build & Configure",
    description: "Use our visual builder or code-first approach to set up pipelines and workflows.",
    icon: <Settings className="w-6 h-6 text-purple-500" />,
  },
  {
    title: "Deploy & Scale",
    description: "Hit deploy and watch your application go live globally. Auto-scaling handles the rest.",
    icon: <Rocket className="w-6 h-6 text-emerald-500" />,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-black py-20 overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="flex items-center flex-col">
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-blue-400 mb-4">
              How It Works
            </span>
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-10 text-center">
              Three steps. <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-purple-500 to-emerald-400">
                Zero complexity.
              </span>
            </h1>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 h-full bg-zinc-950/50 backdrop-blur-sm">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col p-6 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" />
              
              <div className="w-14 h-14 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-6 shadow-xl group-hover:border-blue-500/50 transition-colors">
                {step.icon}
              </div>
              
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-mono font-bold text-zinc-500">STEP 0{index + 1}</span>
                <div className="h-px flex-1 bg-linear-to-r from-zinc-800 to-transparent" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {step.title}
              </h3>
              
              <p className="text-zinc-400 leading-relaxed mb-6">
                {step.description}
              </p>

              <div className="mt-auto flex items-center gap-2 text-sm text-zinc-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Ready to integrate</span>
              </div>
            </div>
          ))}
          
          {/* Dashboard Preview / Image Area */}
          <div className="md:col-span-3 mt-4 rounded-2xl border border-white/5 bg-black/40 overflow-hidden h-[300px] relative">
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop" 
              alt="Platform Preview" 
              className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-black/60 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-zinc-300 font-mono tracking-widest uppercase">System Status: Operational</span>
                <div className="ml-auto flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-black bg-zinc-800" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
