import { Link } from "@/i18n/navigation";
const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/who-we-are" },
  { label: "Our Products", href: "/our-products" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function FooterNavigation() {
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
}
