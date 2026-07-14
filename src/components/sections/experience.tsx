import {
  Building2,
  FlaskConical,
  GraduationCap,
  Laptop2,
  type LucideIcon,
  Rocket,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { experience } from "@/lib/data";

const icons: LucideIcon[] = [
  Rocket,
  GraduationCap,
  Laptop2,
  Users,
  FlaskConical,
  Building2,
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've grown, led, and built."
          description="A timeline of leadership, competition, and hands-on technical work."
          className="mb-16"
        />

        <div className="relative">
          <div className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-accent/60 via-border to-transparent sm:left-[23px]" />

          <ol className="flex flex-col gap-8">
            {experience.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <li key={item.title} className="relative pl-14 sm:pl-16">
                  <Reveal delay={index * 0.05}>
                    <span className="glass absolute top-0 left-0 flex size-10 items-center justify-center rounded-full border-border sm:size-12">
                      <Icon className="size-4.5 text-accent sm:size-5" />
                    </span>

                    <GlassCard className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent">
                        {item.org}
                      </p>
                      <p className="mt-3 text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
