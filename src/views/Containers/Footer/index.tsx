import React from "react";
import FooterTailwind from "./FooterTailwind";

type FooterProps = {
  layoutLogo: string;
};

const Footer: React.FC<FooterProps> = ({ layoutLogo }) => {
  return (
    <FooterTailwind />
  );
};
export default Footer;
