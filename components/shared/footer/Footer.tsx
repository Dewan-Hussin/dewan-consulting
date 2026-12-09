"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "cn";
import Image from "next/image";

import {
  ArrowUpRight,
  // Facebook,
  Mail,
  MapPin,
  Phone,
  // Youtube,
} from "lucide-react";
import FooterLogo from "./FooterLogo";
import SocialLinks from "./SocialLinks";
import FooterNavigation from "./FooterNavigation";
import FooterContact from "./FooterContact";

const contactDetails = {
  address: "4-2nd Said Zakaria Khalil st., Sheraton Heliopolis, Cairo, Egypt.",
  tel: "(+2)02-226-78-190",
  fax: "(+2)02-226-78-189",
  email: ["Info@dewan-eg.com", "Sales@dewan-eg.com"],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100063863771967",
    x: "https://x.com/DewanEg",
    youtube: "https://www.youtube.com/channel/UC3B7zeCNh3hOcilf99qWviQ",
  },
};

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];
/* 
function FooterLogo() {
  return (
    <Link
      href="/"
      aria-label="Dewan Consulting Home"
      className="group inline-flex w-fit items-center gap-3"
    >
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white transition-colors dark:border-white/10 dark:bg-white/5">
        <Image
          src="/images/footer/logo-black.png"
          width={34}
          height={34}
          alt="Dewan Consulting"
          className="size-9 object-contain dark:hidden"
        />

        <Image
          src="/images/navbar/logo.png"
          width={34}
          height={34}
          alt="Dewan Consulting"
          className="hidden size-9 object-contain dark:block"
        />
      </div>

      <div className="flex flex-col">
        <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
          Dewan Consulting
        </span>

        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Consulting & Solutions
        </span>
      </div>
    </Link>
  );
}

function SocialLinks() {
  const socialLinks = [
    {
      name: "Facebook",
      href: contactDetails.social.facebook,
      icon: "Facebook",
    },
    {
      name: "X",
      href: contactDetails.social.x,
    },
    {
      name: "YouTube",
      href: contactDetails.social.youtube,
      icon: "Youtube",
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {socialLinks.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={cn(
            "flex size-10 items-center justify-center rounded-xl",
            "border border-slate-200 text-slate-600 transition-all duration-300",
            "hover:-translate-y-1 hover:border-main hover:bg-main hover:text-white",
            "dark:border-white/10 dark:text-slate-400",
            "dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-950",
          )}
        >
          {Icon ? (
            <div>i</div>
          ) : (
            <span className="text-sm font-bold">𝕏</span>
          )}
        </a>
      ))}
    </div>
  );
}

function FooterContact() {
  const phoneHref = contactDetails.tel.replace(/[^\d+]/g, "");
  const faxHref = contactDetails.fax.replace(/[^\d+]/g, "");

  return (
    <div>
      <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-slate-900 dark:text-white">
        Contact Information
      </h3>

      <ul className="flex flex-col gap-5">
        {contactDetails.email.map((email) => (
          <li key={email}>
            <a
              href={`mailto:${email}`}
              className="group flex items-start gap-3 text-sm text-slate-600 transition-colors hover:text-main dark:text-slate-400 dark:hover:text-white"
            >
              <Mail
                size={17}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-main dark:text-slate-300"
              />

              <span className="break-all">{email}</span>
            </a>
          </li>
        ))}

        <li>
          <a
            href={`tel:${phoneHref}`}
            className="flex items-start gap-3 text-sm text-slate-600 transition-colors hover:text-main dark:text-slate-400 dark:hover:text-white"
          >
            <Phone
              size={17}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-main dark:text-slate-300"
            />

            <span>{contactDetails.tel}</span>
          </a>
        </li>

        <li>
          <a
            href={`tel:${faxHref}`}
            className="flex items-start gap-3 text-sm text-slate-600 transition-colors hover:text-main dark:text-slate-400 dark:hover:text-white"
          >
            <Phone
              size={17}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-main dark:text-slate-300"
            />

            <span>Fax: {contactDetails.fax}</span>
          </a>
        </li>

        <li>
          <div className="flex items-start gap-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
            <MapPin
              size={17}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-main dark:text-slate-300"
            />

            <span>{contactDetails.address}</span>
          </div>
        </li>
      </ul>
    </div>
  );
}

function FooterNavigation() {
  return (
    <div>
      <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-slate-900 dark:text-white">
        Explore
      </h3>

      <ul className="flex flex-col gap-4">
        {footerLinks.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="group flex w-fit items-center gap-2 text-sm text-slate-600 transition-colors hover:text-main dark:text-slate-400 dark:hover:text-white"
            >
              <span className="size-1 rounded-full bg-slate-300 transition-colors group-hover:bg-main dark:bg-slate-600 dark:group-hover:bg-white" />

              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
} */

// function FooterCTA() {
//   return (
//     <div
//       className={cn(
//         "relative mb-14 flex flex-col gap-6 overflow-hidden rounded-2xl",
//         "border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9",
//         "dark:border-white/10 dark:bg-white/[0.035]",
//       )}
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-main opacity-[0.05] blur-3xl dark:opacity-10"
//       />

//       <div className="relative max-w-xl">
//         <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-main dark:text-slate-300">
//           Let&apos;s Work Together
//         </span>

//         <h2
//           id="footer-heading"
//           className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
//         >
//           Have a project in mind?
//         </h2>

//         <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
//           Get in touch with our team and let&apos;s discuss how we can help
//           your business move forward.
//         </p>
//       </div>

//       <Link
//         href="/contact"
//         className={cn(
//           "group relative inline-flex shrink-0 items-center justify-center gap-3",
//           "rounded-xl bg-main px-6 py-3.5",
//           "text-sm font-semibold text-white shadow-lg shadow-black/5",
//           "transition-all duration-300 hover:-translate-y-1 hover:opacity-90",
//         )}
//       >
//         Get in Touch

//         <ArrowUpRight
//           size={17}
//           className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//         />
//       </Link>
//     </div>
//   );
// }

export default function Footer() {
  return (
    <footer
      className={cn(
        "relative w-full overflow-hidden border-t border-slate-200",
        "bg-white font-sans dark:border-white/10 dark:bg-[#09090b]",
      )}
      aria-labelledby="footer-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-main/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-16">
          {/* <FooterCTA /> */}

          <div
            className={cn(
              "grid grid-cols-1 gap-12",
              "sm:grid-cols-2",
              "lg:grid-cols-[1.4fr_0.7fr_1.2fr] lg:gap-16",
            )}
          >
            {/* Brand */}
            <div className="flex flex-col items-start">
              <FooterLogo />

              <p className="mt-6 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">
                Dewan Consulting
                <span className="mx-1.5 text-slate-400">—</span>
                Consulting & Solutions.
              </p>

              <div className="mt-7">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  Follow Us
                </p>

                <SocialLinks />
              </div>
            </div>

            {/* Navigation */}
            <FooterNavigation />

            {/* Contact */}
            <FooterContact />
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={cn(
            "flex flex-col gap-3 border-t border-slate-200 py-6",
            "text-center sm:flex-row sm:items-center sm:justify-between sm:text-left",
            "dark:border-white/10",
          )}
        >
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} Dewan Consulting. All rights reserved.
          </p>

          <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-500">
            Consulting & Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}