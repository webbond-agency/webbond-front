import Logo3D from "./logo-3d";
import ContactsDesktop from "../contacts/contacts-desktop";
import Container from "../ui/container";

const Footer = () => {
  return (
    <footer className="pb-[20px] sm:pb-[40px] md:pb-[30px] overflow-y-clip">
      <Container className=" md:pt-0 ">
        <div className="w-full h-px bg-linear-to-r from-white via-white to-[#686868] mb-[32px] md:mb-[41px] " />
        <ContactsDesktop />

        <div className="relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-[12px] bg-[linear-gradient(193deg,#ff2b1f_0%,#680c0c_100%)] h-[72px] px-[18px] md:h-[96px] md:px-[32px]">
          <Logo3D className="relative z-20 w-[170px] md:w-[280px]" />
          <p className="relative z-20 font-montserrat text-[11px] md:text-[13px] font-light whitespace-nowrap uppercase tracking-[0.08em] text-white/80">
            © {new Date().getFullYear()} Webbond
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
