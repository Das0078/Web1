import { HiLightningBolt, HiShieldCheck, HiChartBar, HiCode, HiServer } from 'react-icons/hi'
import { HiSparkles } from 'react-icons/hi2'
import RadialOrbitalTimeline from './ui/radial-orbital-timeline'

const featuresData = [
  {
    id: 1,
    title: "Lightning Deploys",
    date: "Instant",
    content: "Push to production in seconds with zero-downtime deployments. Our edge network ensures your app loads instantly, everywhere.",
    category: "Performance",
    icon: HiLightningBolt,
    relatedIds: [4, 5],
    status: "completed" as const,
    energy: 100,
    color: "#F59E0B", // Amber
  },
  {
    id: 2,
    title: "Enterprise Security",
    date: "Certified",
    content: "SOC 2 Type II certified with end-to-end encryption, SSO, RBAC, and audit logs. Military-grade protection for your data.",
    category: "Security",
    icon: HiShieldCheck,
    relatedIds: [3, 4],
    status: "completed" as const,
    energy: 95,
    color: "#10B981", // Emerald
  },
  {
    id: 3,
    title: "Real-Time Analytics",
    date: "Live",
    content: "Track every metric that matters with live dashboards, custom reports, and AI-powered insights that surface actionable intelligence.",
    category: "Insights",
    icon: HiChartBar,
    relatedIds: [2, 6],
    status: "in-progress" as const,
    energy: 85,
    color: "#3B82F6", // Blue
  },
  {
    id: 4,
    title: "Developer-First API",
    date: "Unified",
    content: "Beautiful, intuitive APIs with SDKs for every major language. Ship integrations in hours, not weeks. Full GraphQL & REST support.",
    category: "DevEx",
    icon: HiCode,
    relatedIds: [1, 5],
    status: "completed" as const,
    energy: 90,
    color: "#8B5CF6", // Purple
  },
  {
    id: 5,
    title: "Infinite Scale",
    date: "Elastic",
    content: "Auto-scaling infrastructure that handles 10 or 10 million requests per second. Pay only for what you use, scale without limits.",
    category: "Infrastructure",
    icon: HiServer,
    relatedIds: [1, 4],
    status: "pending" as const,
    energy: 100,
    color: "#F43F5E", // Rose
  },
  {
    id: 6,
    title: "AI Co-Pilot",
    date: "Smart",
    content: "Built-in AI that writes code, debugs issues, and optimizes performance. Like having a senior engineer available 24/7.",
    category: "AI",
    icon: HiSparkles,
    relatedIds: [3, 4],
    status: "pending" as const,
    energy: 75,
    color: "#6366F1", // Indigo
  },
];

export default function Features() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-surface">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-verse-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-verse-400 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Capabilities
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <span className="text-gradient-subtle">Everything you need.</span>
            <br />
            <span className="text-text-secondary">Nothing you don't.</span>
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
            A complete platform engineered for the modern enterprise. Every
            feature built with obsessive attention to performance and developer
            experience.
          </p>
        </div>

        {/* Orbital Timeline */}
        <div className="relative w-full overflow-visible">
            <RadialOrbitalTimeline timelineData={featuresData} />
        </div>
      </div>
    </section>
  )
}
