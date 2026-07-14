import Image from "next/image";
import { Brain, Calendar, MapPin, User } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { aboutFocus, siteConfig } from "@/lib/data";

const infoItems = [
  { icon: User, label: "Name", value: siteConfig.name },
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Calendar, label: "Age", value: `${siteConfig.age}` },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="The person behind the code."
          className="mb-16"
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="group relative">
              <div className="bg-gradient-brand absolute -inset-3 rounded-[32px] opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />
              <GlassCard className="relative aspect-[4/5] overflow-hidden rounded-[28px] p-0">
                <Image
                  src="/profile.jpg"
                  alt={siteConfig.name}
                  fill
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="object-cover"
                  priority
                />
              </GlassCard>
            </div>
          </Reveal>

          <div className="flex flex-col gap-10">
            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {infoItems.map((item) => (
                <StaggerItem key={item.label}>
                  <GlassCard className="flex h-full flex-col gap-3 p-5">
                    <item.icon className="size-5 text-accent" />
                    <div>
                      <p className="text-xs tracking-wide text-muted-foreground uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  </GlassCard>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <Reveal delay={0.1}>
              <GlassCard className="p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-2">
                  <Brain className="size-5 text-accent" />
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Focus Areas
                  </p>
                </div>
                <div className="mb-6 flex flex-wrap gap-2">
                  {aboutFocus.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-full border border-border bg-muted px-3.5 py-1.5 text-sm text-foreground/90"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
                <p className="text-balance text-lg leading-relaxed text-muted-foreground">
                  I aspire to build technologies that solve meaningful global
                  challenges. My interests span machine learning, software
                  engineering, mathematics, and entrepreneurship. My
                  long-term goal is to contribute to cutting-edge AI research
                  while creating products that positively impact millions of
                  people.
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
