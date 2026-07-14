import { GraduationCap, School, Star, Target } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { dreamUniversities, siteConfig } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education"
          title="Where I've studied, and where I'm headed."
          className="mb-16"
        />

        <Reveal className="mb-12">
          <GlassCard className="flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="glass flex size-14 shrink-0 items-center justify-center rounded-2xl border-border">
              <School className="size-6 text-accent" />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                School No. 279
              </h3>
              <p className="mt-1 text-muted-foreground">
                Secondary education in {siteConfig.location}, with an
                emphasis on mathematics, computer science, and the physical
                sciences.
              </p>
            </div>
          </GlassCard>
        </Reveal>

        <div className="mb-8 flex items-center gap-2">
          <Target className="size-4 text-accent" />
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Dream Universities
          </p>
        </div>

        <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {dreamUniversities.map((uni) => (
            <StaggerItem key={uni.name}>
              <GlassCard className="group flex h-full flex-col items-center gap-3 p-6 text-center">
                <span className="flex size-12 items-center justify-center rounded-full border border-border bg-accent/10 transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="size-5 text-accent" />
                </span>
                <p className="text-lg font-bold text-foreground">
                  {uni.name}
                </p>
                <p className="text-xs text-muted-foreground">{uni.full}</p>
                <Star className="size-3.5 text-accent/70" />
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
