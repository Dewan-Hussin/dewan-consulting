import { contactDetails } from "@/app/api/contact/contactRoute";
import { cn } from "cn";

export default function SocialLinks() {
  const socialLinks = [
    {
      name: "Facebook",
      href: contactDetails.social.facebook,
      icon: FacebookIcon,
    },
    {
      name: "X",
      href: contactDetails.social.x,
    },
    {
      name: "YouTube",
      href: contactDetails.social.youtube,
      icon: YouTubeIcon,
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
            "group",
          )}
        >
          {Icon ? (
            <div>
              <Icon />
            </div>
          ) : (
            <span className="text-sm font-bold text-[#232322] group-hover:text-white">
              𝕏
            </span>
          )}
        </a>
      ))}
    </div>
  );
}

function FacebookIcon(props: any) {
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      xmlnsXlink={"http://www.w3.org/1999/xlink"}
      fill={"#0967FF"}
      height={"1em"}
      width={"1em"}
      version={"1.1"}
      viewBox={"-337 273 123.5 256"}
      xmlSpace={"preserve"}
      aria-hidden={"true"}
      focusable={"false"}
      className="group-hover:fill-white"
      {...props}
    >
      <path
        d={
          "M-260.9,327.8c0-10.3,9.2-14,19.5-14c10.3,0,21.3,3.2,21.3,3.2l6.6-39.2c0,0-14-4.8-47.4-4.8c-20.5,0-32.4,7.8-41.1,19.3  c-8.2,10.9-8.5,28.4-8.5,39.7v25.7H-337V396h26.5v133h49.6V396h39.3l2.9-38.3h-42.2V327.8z"
        }
      />
    </svg>
  );
}

function YouTubeIcon(props: any) {
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"#FF0132"}
      width={"2em"}
      height={"2em"}
      viewBox={"0 0 24 24"}
      aria-hidden={"true"}
      focusable={"false"}
      className="group-hover:fill-white"
      {...props}
    >
      <path
        d={
          "M19.67 8.14002C19.5811 7.7973 19.4028 7.48433 19.1533 7.23309C18.9038 6.98185 18.5921 6.80134 18.25 6.71001C16.176 6.4654 14.0883 6.35517 12 6.38001C9.91174 6.35517 7.82405 6.4654 5.75001 6.71001C5.40793 6.80134 5.09622 6.98185 4.84674 7.23309C4.59725 7.48433 4.41894 7.7973 4.33001 8.14002C4.10282 9.41396 3.99236 10.706 4.00001 12C3.99198 13.3007 4.10244 14.5994 4.33001 15.88C4.42355 16.2172 4.60391 16.5239 4.85309 16.7696C5.10226 17.0153 5.41153 17.1913 5.75001 17.28C7.82405 17.5246 9.91174 17.6349 12 17.61C14.0883 17.6349 16.176 17.5246 18.25 17.28C18.5885 17.1913 18.8978 17.0153 19.1469 16.7696C19.3961 16.5239 19.5765 16.2172 19.67 15.88C19.8976 14.5994 20.008 13.3007 20 12C20.0077 10.706 19.8972 9.41396 19.67 8.14002ZM10.36 14.39V9.63001L14.55 12L10.36 14.38V14.39Z"
        }
      />
    </svg>
  );
}
