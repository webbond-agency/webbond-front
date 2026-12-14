import Image from "next/image";
import Logo3D from "./logo-3d";
import ContactsDesktop from "../contacts/contacts-desktop";
import Container from "../ui/container";

const Footer = () => {
  return (
    <footer className="pb-[20px] sm:pb-[40px] md:pb-[30px] overflow-y-clip">
      <Container className=" md:pt-0 ">
        <div className="w-full h-px bg-linear-to-r from-white via-white to-[#686868] mb-[32px] md:mb-[41px] " />
        <ContactsDesktop />

        <div className="md:hidden relative w-full h-[143px] flex items-center">
          <div className="absolute inset-0 rounded-[12px] bg-[linear-gradient(193deg,#ff2b1f_0%,#680c0c_100%)]" />
          <Logo3D className="relative z-20 w-full px-[18px]" />

          {/* Декор накладывается сверху в режиме multiply для эффекта глубоких теней */}
          <Image
            src="/footer-decor.png"
            alt="Footer Decor"
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            quality={60}
            className="object-cover opacity-60 mix-blend-multiply pointer-events-none z-10"
          />
        </div>
        <div className="hidden md:block relative w-full h-[376px] rounded-[12px] bg-[linear-gradient(193deg,#ff2b1f_0%,#680c0c_100%)]">
          <Image
            src="/desktop-footer-decor.webp"
            alt="Desktop Footer Decor"
            fill
            sizes="100vw"
            quality={80}
            className="object-cover opacity-40 mix-blend-overlay pointer-events-none saturate-150 contrast-150 z-10 rounded-[12px]"
          />
          <Logo3D className="absolute inset-x-[40px] bottom-[60px] z-20 lg:inset-x-[60px]" />
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
