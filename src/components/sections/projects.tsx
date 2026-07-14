import {
  Bot,
  Building2,
  FlaskConical,
  type LucideIcon,
  Radar,
  Rocket,
  SquareArrowOutUpRight,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { GithubIcon } from "@/components/shared/social-icons";
import { projects } from "@/lib/data";

const icons: LucideIcon[] = [Bot, Radar, Building2, FlaskConical, Rocket];

export function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built and shipped."
          description="A selection of projects spanning machine learning, tooling, and community platforms."
          className="mb-16"
        />

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = icons[index % icons.length];
            return (
              <StaggerItem key={project.title} className="h-full">
                <GlassCard className="group flex h-full flex-col overflow-hidden p-0">
                  <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-[linear-gradient(145deg,rgba(99,102,241,0.14),rgba(139,92,246,0.08)_45%,rgba(6,182,212,0.12))]">
                    <Icon
                      strokeWidth={1}
                      className="size-16 text-muted-foreground/40 transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--card)_0%,transparent_60%)]" />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <GithubIcon className="size-4" />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                      >
                        Live Demo
                        <SquareArrowOutUpRight className="size-3.5" />
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
