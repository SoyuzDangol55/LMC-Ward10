
import { useState } from "react";
import logo from "../../assets/ward10-logo.png";
import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "गृहपृष्ठ", path: "/" },
    { name: "हाम्रो बारेमा", path: "/about" },
    { name: "कर्मचारी", path: "/Employee" },
    { name: "चिकित्सक", path: "/Activedoctor" },
    { name: "सूचना", path: "/Notice" },
    { name: "समाचार", path: "/News" },
    { name: "कार्यक्रम", path: "/events" },
    { name: "स्थानहरू", path: "/places" },
  ];

  const secondaryLinks = [
    "व्यवसाय",
    "लेख",
    "ग्यालरी",
    "प्रकाशन",
    "बिदा",
    "ल्याब रिपोर्ट",
    "गुनासो",
    "घटना दर्ता",
  ];

  return (
    <>
      <nav className="Nav-Bar">

        {/* Top Contact Bar */}
        <div className="top">
          <p className="Heading">
            📞 ०१ - ५९०२५१६ · ✉ ward10@lmc.gov.np
          </p>

          <p>
            ललितपुर महानगरपालिका · वडा नं. १०
          </p>
        </div>

        {/* Main Navigation */}
        <div className="maindiv">

          <Link to="/" className="manage-logo" onClick={closeMenu}>
            <img
              src={logo}
              alt="Ward 10 Logo"
              className="logo"
            />

            <p>
              <b>ललितपुर महानगरपालिका</b>
              <br />
              १० नं. वडा कार्यालय
              <br />
              ज्वागल, कोपुण्डोल, ललितपुर
              बागमती प्रदेश, नेपाल
            </p>
          </Link>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        <hr />

      </nav>

      {/* Secondary Navigation */}
      <nav className="secondaryNav">
        <ul>
          {secondaryLinks.map((link) => (
            <li key={link}>
              <a href="#">{link}</a>
            </li>
          ))}

          <li>
            <a href="#" className="glow">
              अनलाइन आवेदन
            </a>
          </li>
        </ul>
      </nav>

      {/* Mobile / Tablet Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

        <div className="mobile-menu-header">

          <img
            src={logo}
            alt="Ward 10 Logo"
            className="logo"
          />

          <div className="mobile-menu-text">
            <p><b>Lalitpur Metropolitan City</b></p>
            <p>10 No. Ward Office</p>
            <p>Jawagal, Kupondole, Lalitpur, Nepal</p>
          </div>

          <button
            className="close-btn"
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            ✕
          </button>

        </div>

        <ul className="mobile-nav-grid">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link to={link.path} onClick={closeMenu}>
                {link.name}
              </Link>
            </li>
          ))}

          {secondaryLinks.map((link) => (
            <li key={link}>
              <a href="#" onClick={closeMenu}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className="mobile-glow"
          onClick={closeMenu}
        >
          Online Application
        </a>

      </div>

      {menuOpen && (
        <div
          className="menu-backdrop"
          onClick={closeMenu}
        />
      )}
    </>
  );
}

export default NavBar;
