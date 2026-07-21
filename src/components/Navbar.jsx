import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Navbar.css";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
    setMenuOpen(false);
  };

  const handleClick = (section) => {
    setActive(section);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#home" className="logo">AWAT</a>

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>

          <a href="#home"
             className={active === "home" ? "active" : ""}
             onClick={() => handleClick("home")}
          >
            {t("navbar.home")}
          </a>

          <a href="#about"
             className={active === "about" ? "active" : ""}
             onClick={() => handleClick("about")}
          >
            {t("navbar.about")}
          </a>

          <a href="#skills"
             className={active === "skills" ? "active" : ""}
             onClick={() => handleClick("skills")}
          >
            {t("navbar.skills")}
          </a>

          <a href="#projects"
             className={active === "projects" ? "active" : ""}
             onClick={() => handleClick("projects")}
          >
            {t("navbar.projects")}
          </a>

          <a href="#contact"
             className={active === "contact" ? "active" : ""}
             onClick={() => handleClick("contact")}
          >
            {t("navbar.contact")}
          </a>

          {/* 🌍 Language Dropdown */}
          <div className="lang">
            <button onClick={() => setLangOpen(!langOpen)}>
              🌐
            </button>

            {langOpen && (
              <div className="lang-dropdown">
                <button onClick={() => changeLanguage("en")}>EN</button>
                <button onClick={() => changeLanguage("ku")}>KR</button>
                <button onClick={() => changeLanguage("ar")}>AR</button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;