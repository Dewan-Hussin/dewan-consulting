import { contactDetails } from "@/app/api/contact/contactRoute";
import { cn } from "cn";

export default function SocialLinks() {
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