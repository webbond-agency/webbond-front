import Logo3D from "./logo-3d";
import ContactsDesktop from "../contacts/contacts-desktop";
import Container from "../ui/container";
import FooterLegal from "./footer-legal";

const Footer = () => {
  return (
    <footer className="overflow-y-clip">
      <div className="w-full h-px bg-linear-to-r from-white via-white to-[#686868] mb-[32px] md:mb-[41px]" />
      <Container>
        <ContactsDesktop />
      </Container>
      <div className="relative w-full bg-[linear-gradient(193deg,#ff2b1f_0%,#680c0c_100%)]">
        <Container className="flex flex-col gap-3 py-[14px] md:flex-row md:items-center md:justify-between md:py-[20px]">
          <Logo3D className="relative z-20 w-[170px] md:w-[260px]" />
          <FooterLegal />
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
