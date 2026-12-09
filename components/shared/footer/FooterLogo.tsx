import { Link } from "@/i18n/navigation";
import Image from "next/image";

export default function FooterLogo() {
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
