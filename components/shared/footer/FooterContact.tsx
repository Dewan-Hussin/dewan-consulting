import { contactDetails } from "@/app/api/contact/contactRoute";
import { Mail, MapPin, Phone } from "lucide-react";

export default function FooterContact() {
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