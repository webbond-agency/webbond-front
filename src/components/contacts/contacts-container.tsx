import FacebookIcon from "./facebook-icon";
import LinkedinIcon from "./linkedin-icon";
import TelegramIcon from "./telegram-icon";
import InstagramIcon from "./instagram-icon";
import { useTranslations } from "next-intl";
import Container from "../ui/container";
import { COMPANY } from "@/lib/site";

export const links = [
  {
    icon: <FacebookIcon />,
    href: "https://www.facebook.com/share/172NiweB8A/",
    label: "Facebook",
  },
  {
    icon: <InstagramIcon />,
    href: "https://www.instagram.com/webbond.agency",
    label: "Instagram",
  },
  {
    icon: <LinkedinIcon />,
    href: "https://www.linkedin.com/company/webbond-digital-agency/",
    label: "LinkedIn",
  },
  {
    icon: <TelegramIcon />,
    href: "https://t.me/Bondarenko_Christina",
    label: "Telegram",
  },
];

const ContactsContainer = () => {
  const t = useTranslations("Contacts");

  return (
    <section className="pb-[36px] md:hidden">
      <Container>
        <div className="relative max-w-[130px] sm:max-w-[200px] font-manrope font-light text-[20px] sm:text-[24px] text-white leading-[120%] before:content-[''] before:block before:absolute before:bottom-[-40px] before:left-0 before:w-[28px] before:h-[2px] before:bg-[#ff2b1f]">
          {t("cvr")}
        </div>
        <div className="mt-15 relative max-w-[160px] font-manrope font-light text-[20px] text-white leading-[120%] before:content-[''] before:block before:absolute before:bottom-[-40px] before:left-0 before:w-[28px] before:h-[2px] before:bg-[#ff2b1f]">
          {t("city")}
        </div>
        <a
          href="mailto:info@webbond.dk"
          className="block mt-15 max-w-[228px] font-manrope font-light text-[20px] text-white leading-[120%] underline decoration-white/20 underline-offset-4"
        >
          {t("email")}
        </a>
        <a
          href={`tel:${COMPANY.phone}`}
          className="block mt-[14px] font-manrope font-light text-[20px] text-white leading-[120%] underline decoration-white/20 underline-offset-4"
        >
          {t("phone")}
        </a>
        <ul className="flex items-center gap-[15px] mt-[36px]">
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_blank" aria-label={link.label}>
                {link.icon}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default ContactsContainer;
