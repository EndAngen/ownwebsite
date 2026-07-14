import {
  Cake,
  FlaskConical,
  Layers,
  Sparkles,
  Users2,
  type LucideIcon,
} from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { achievements } from "@/lib/data";

const icons: LucideIcon[] = [Cake, Layers, Sparkles, Users2, FlaskConical];

export function Achievements() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 text-center">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            By The Numbers
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {achievements.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <StaggerItem key={item.label}>
                <GlassCard className="flex h-full flex-col items-center gap-3 p-6 text-center">
                  <Icon className="size-5 text-accent" />
                  <p className="text-3xl font-bold text-foreground sm:text-4xl">
                    {item.value !== null ? (
                      <AnimatedCounter value={item.value} suffix={item.suffix} />
                    ) : (
                      <span className="text-2xl sm:text-3xl">—</span>
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
