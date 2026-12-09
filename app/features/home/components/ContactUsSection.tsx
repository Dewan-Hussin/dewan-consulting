import { Link } from "@/i18n/navigation";
import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import React from "react";

export default function ContactUsSection() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div
          className={cn(
            "relative mb-14 flex flex-col gap-6 overflow-hidden rounded-2xl",
            "border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9",
            "dark:border-white/10 dark:bg-white/[0.035]",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-main opacity-[0.05] blur-3xl dark:opacity-10"
          />

          <div className="relative max-w-xl">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-main dark:text-slate-300">
              Let&apos;s Work Together
            </span>

            <h2
              id="footer-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Have a project in mind?
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
              Get in touch with our team and let&apos;s discuss how we can help
              your business move forward.
            </p>
          </div>

          <Link
            href="/contact-us"
            className={cn(
              "group relative inline-flex shrink-0 items-center justify-center gap-3",
              "rounded-xl bg-main px-6 py-3.5",
              "text-sm font-semibold text-white shadow-lg shadow-black/5",
              "transition-all duration-300 hover:-translate-y-1 hover:opacity-90",
            )}
          >
            Get in Touch
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
