"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { GradientSphere } from "@/components/shared/gradient-sphere";
import { siteConfig } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col items-start text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <MapPin className="size-3.5 text-accent" />
            {siteConfig.location}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="text-balance text-5xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[80px]"
          >
            Building{" "}
            <span className="text-gradient-brand animate-gradient-shift">
              AI
            </span>{" "}
            that changes the future.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
            className="mt-6 max-w-xl text-balance text-lg text-muted-foreground sm:text-xl"
          >
            I&apos;m {siteConfig.name}, an AI &amp; Machine Learning student
            from Uzbekistan passionate about solving global problems through
            technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "group h-14 rounded-full px-7 text-base font-semibold hover:bg-primary/90"
                )}
              >
                View Projects
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "glass-hover h-14 rounded-full border-border bg-transparent px-7 text-base font-semibold text-foreground hover:bg-muted"
                )}
              >
                Contact Me
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="hidden lg:block"
        >
          <GradientSphere />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute inset-x-0 bottom-8 hidden flex-col items-center gap-2 sm:flex"
      >
        <span className="text-xs tracking-widest text-muted-foreground uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-4 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
