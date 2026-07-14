"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/shared/glass-card";
import { Magnetic } from "@/components/shared/magnetic";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { socialLinks, siteConfig } from "@/lib/data";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TelegramIcon,
} from "@/components/shared/social-icons";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
};

type Status = "idle" | "sending" | "sent";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together."
          description="Have a project, research idea, or opportunity in mind? I'd love to hear from you."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <GlassCard className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  Get in touch
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-4 flex items-center gap-3 text-lg font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span className="glass flex size-10 shrink-0 items-center justify-center rounded-xl border-border">
                    <Mail className="size-4.5 text-accent" />
                  </span>
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </div>

              <div>
                <p className="mb-4 text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  Find me online
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = iconMap[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.label}
                        className="glass glass-hover flex size-11 items-center justify-center rounded-xl border-border text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Icon className="size-4.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <GlassCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="h-11 rounded-xl px-4"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="h-11 rounded-xl px-4"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Tell me about your idea or opportunity..."
                    className="min-h-36 rounded-xl px-4 py-3"
                  />
                </div>

                <Magnetic className="self-start">
                  <Button
                    type="submit"
                    disabled={status !== "idle"}
                    className="h-12 gap-2 rounded-full px-7 text-base font-semibold hover:bg-primary/90"
                  >
                    {status === "idle" && (
                      <>
                        Send Message
                        <Send className="size-4" />
                      </>
                    )}
                    {status === "sending" && (
                      <>
                        Sending
                        <Loader2 className="size-4 animate-spin" />
                      </>
                    )}
                    {status === "sent" && (
                      <>
                        Sent
                        <CheckCircle2 className="size-4" />
                      </>
                    )}
                  </Button>
                </Magnetic>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
