"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Check, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { socialIconMap } from "@/lib/icon-map";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";
import type { PersonalInfo } from "@/types/portfolio";

export function Contact({ personal }: { personal: PersonalInfo }) {
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      toast.success("Message sent — I'll get back to you within a day or two.");
      reset();
    } catch {
      toast.error("Network error. Please try again in a moment.");
    }
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(personal.email);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  }

  const mapQuery = encodeURIComponent(personal.location);

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index={9}
          eyebrow="Contact"
          title="Let's build something"
          description="Have a project in mind, or just want to say hi? The form goes straight to my inbox."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info panel */}
          <div className="space-y-6">
            <div className="flex items-center justify-between rounded-sm border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <Mail className="size-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium">{personal.email}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
              </Button>
            </div>

            {personal.phone && (
              <div className="flex items-center gap-3 rounded-sm border border-border bg-card p-5">
                <Phone className="size-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium">{personal.phone}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 rounded-sm border border-border bg-card p-5">
              <MapPin className="size-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium">{personal.location}</p>
              </div>
            </div>

            <div className="flex gap-2">
              {personal.social.map((s) => {
                const Icon = socialIconMap[s.platform];
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target={s.platform === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-sm border border-border">
              <iframe
                title="Location map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-56 w-full grayscale-[0.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5 rounded-sm border border-border bg-card p-6 sm:p-8"
            noValidate
          >
            {/* Honeypot — hidden from real users, catches simple bots */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
              {...register("company")}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Jane Doe"
                  aria-invalid={!!errors.name}
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-danger">{errors.name.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-danger">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="Project inquiry"
                aria-invalid={!!errors.subject}
                {...register("subject")}
              />
              {errors.subject && (
                <p className="text-xs text-danger">{errors.subject.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell me a bit about what you're building…"
                aria-invalid={!!errors.message}
                {...register("message")}
              />
              {errors.message && (
                <p className="text-xs text-danger">{errors.message.message}</p>
              )}
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  Send message
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
