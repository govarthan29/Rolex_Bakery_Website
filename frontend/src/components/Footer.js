import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="siteFooter">
      <div className="footerContainer">

        <div className="footerBrand">
          <h2>Rolex Cakes & Bakery</h2>
          <p>Freshly baked happiness, every day.</p>
        </div>

        <div className="footerInfo">
          <p>118, Kasthuriyar Road</p>
          <p>Jaffna Town, Sri Lanka, 40000</p>
          <p>📞 +94 212 229 402</p>
        </div>

        <div className="footerBottom">
          <p>© {new Date().getFullYear()} Rolex Cakes & Bakery. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;