import { professionalIdentity } from "@/lib/profile";

const Footer = () => {
  return (
    <footer className="site-footer">
      <span>Arnab Ghosh · {professionalIdentity}</span>
      <span>Thoughtful work, carefully built · Arambagh, West Bengal</span>
      <span>© 2026</span>
    </footer>
  );
};

export default Footer;
