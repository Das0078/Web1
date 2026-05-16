"use client";
import { useState, useEffect, useRef } from "react";
import { HiArrowRight, HiLink, HiLightningBolt as HiZap } from "react-icons/hi";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
  color: string;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
}

export default function RadialOrbitalTimeline({
  timelineData,
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const newPulseEffect: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulseEffect[relId] = true;
        });
        setPulseEffect(newPulseEffect);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer: any;

    if (autoRotate) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.3) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate]);

  const centerViewOnNode = (nodeId: number) => {
    if (!nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 240; 
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.4,
      Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    const relatedItems = getRelatedItems(activeNodeId);
    return relatedItems.includes(itemId);
  };

  const getStatusStyles = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed":
        return "text-white bg-verse-600 border-verse-500";
      case "in-progress":
        return "text-black bg-white border-black";
      case "pending":
        return "text-white bg-white/10 border-white/20";
      default:
        return "text-white bg-white/10 border-white/20";
    }
  };

  return (
    <div
      className="w-full h-full min-h-[600px] flex flex-col items-center justify-center bg-transparent overflow-hidden"
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="relative w-full max-w-5xl h-full flex items-center justify-center">
        <div
          className="absolute w-full h-full flex items-center justify-center"
          ref={orbitRef}
          style={{
            perspective: "1200px",
          }}
        >
          {/* Center Logo Node */}
          <div className="absolute w-20 h-20 rounded-3xl bg-linear-to-br from-verse-500 to-verse-700 flex items-center justify-center z-10 shadow-2xl shadow-verse-500/20">
            <div className="absolute inset-0 bg-linear-to-t from-verse-800/50 to-transparent rounded-3xl" />
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="relative z-10">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" opacity="0.9" />
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            </svg>
            
            {/* Animated Rings */}
            <div className="absolute w-28 h-28 rounded-full border border-verse-500/30 animate-ping-orbital opacity-70"></div>
            <div
              className="absolute w-36 h-36 rounded-full border border-verse-500/20 animate-ping-orbital opacity-50"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>

          {/* Main Orbit Path */}
          <div className="absolute w-[480px] h-[480px] rounded-full border border-white/5 pointer-events-none"></div>

          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => { nodeRefs.current[item.id] = el }}
                className="absolute transition-all duration-700 cursor-pointer"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                {/* Pulse Glow */}
                <div
                  className={cn(
                    "absolute rounded-full -inset-4 transition-opacity duration-1000",
                    isPulsing ? "animate-pulse-orbital opacity-100" : "opacity-0"
                  )}
                  style={{
                    background: `radial-gradient(circle, ${item.color}44 0%, ${item.color}00 70%)`,
                  }}
                ></div>

                {/* Node Circle */}
                <div
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 transform border-2",
                    isExpanded 
                      ? "bg-white text-black border-white shadow-xl shadow-white/20 scale-125" 
                      : isRelated
                      ? "scale-110"
                      : "bg-surface-elevated text-text-secondary border-border hover:border-verse-500/50"
                  )}
                  style={{
                    backgroundColor: isExpanded ? 'white' : (isRelated ? item.color : undefined),
                    borderColor: isExpanded ? 'white' : (isRelated ? item.color : undefined),
                    color: isExpanded ? 'black' : (isRelated ? 'white' : undefined),
                    boxShadow: isRelated ? `0 0 20px ${item.color}44` : undefined
                  }}
                >
                  <Icon color={item.color} className="w-6 h-6" />
                </div>

                {/* Node Title */}
                <div
                  className={cn(
                    "absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold tracking-widest uppercase transition-all duration-500",
                    isExpanded ? "opacity-100 scale-110" : "text-text-muted opacity-60"
                  )}
                  style={{ color: isExpanded ? item.color : (isRelated ? item.color : item.color) }}
                >
                  {item.title}
                </div>

                {/* Expanded Card */}
                {isExpanded && (
                  <Card className="absolute top-24 left-1/2 -translate-x-1/2 w-72 bg-surface-card/95 backdrop-blur-xl border-border shadow-2xl shadow-black/50 animate-in fade-in zoom-in duration-300">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-verse-500/50"></div>
                    <CardHeader className="pb-3 px-5 pt-5">
                      <div className="flex justify-between items-center mb-1">
                        <Badge
                          className={cn("px-2 py-0 text-[9px] font-bold tracking-tighter", getStatusStyles(item.status))}
                        >
                          {item.status.toUpperCase().replace("-", " ")}
                        </Badge>
                        <span className="text-[10px] font-mono text-text-muted">
                          {item.date}
                        </span>
                      </div>
                      <CardTitle className="text-base font-display font-bold">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-5 pb-5 pt-0">
                      <p className="text-xs text-text-secondary leading-relaxed mb-4">
                        {item.content}
                      </p>

                      <div className="space-y-2 pt-3 border-t border-border">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="flex items-center text-text-muted">
                            <HiZap className="mr-1" style={{ color: item.color }} />
                            Efficiency
                          </span>
                          <span className="font-mono" style={{ color: item.color }}>{item.energy}%</span>
                        </div>
                        <div className="w-full h-1 bg-surface-hover rounded-full overflow-hidden">
                          <div
                            className="h-full transition-all duration-1000"
                            style={{ 
                              width: `${item.energy}%`,
                              backgroundColor: item.color,
                              boxShadow: `0 0 10px ${item.color}44`
                            }}
                          ></div>
                        </div>
                      </div>

                      {item.relatedIds.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-border">
                          <div className="flex items-center mb-2">
                            <HiLink className="text-text-muted mr-1 w-3 h-3" />
                            <h4 className="text-[9px] uppercase tracking-widest font-bold text-text-muted">
                              Connected
                            </h4>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.relatedIds.map((relatedId) => {
                              const relatedItem = timelineData.find(
                                (i) => i.id === relatedId
                              );
                              return (
                                <button
                                  key={relatedId}
                                  className="flex items-center h-6 px-2 text-[9px] font-medium rounded-md border border-border bg-surface-hover transition-all"
                                  style={{ 
                                    borderColor: 'var(--border)',
                                  }}
                                  onMouseEnter={(e) => {
                                    if (relatedItem?.color) {
                                      e.currentTarget.style.borderColor = `${relatedItem.color}88`;
                                      e.currentTarget.style.color = relatedItem.color;
                                    }
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border)';
                                    e.currentTarget.style.color = 'inherit';
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleItem(relatedId);
                                  }}
                                >
                                  {relatedItem?.title}
                                  <HiArrowRight className="ml-1 opacity-50" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
