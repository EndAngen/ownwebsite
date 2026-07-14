"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to bring ideas to life."
          className="mb-16"
        />

        <div className="flex flex-col gap-10">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 0.06}>
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">
                <p className="w-full shrink-0 text-sm font-medium tracking-wide text-muted-foreground uppercase sm:w-36">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: groupIndex * 0.06 + index * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="glass cursor-default rounded-full border-border px-4 py-2 text-sm font-medium text-foreground/90 transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
