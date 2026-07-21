import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Navbar.css";


function Navbar() {


  const { t, i18n } = useTranslation();


  const [menuOpen, setMenuOpen] = useState(false);


  const [languageOpen, setLanguageOpen] = useState(false);





  const changeLanguage = (lang)=>{


    i18n.changeLanguage(lang);


    setLanguageOpen(false);


    setMenuOpen(false);


  };






  return (


    <nav className="navbar">


      <div className="navbar-container">






        {/* LOGO */}


        <NavLink 
  to="/"
  className="logo"
>

  <img 
    src="/images/logo.png" 
    alt="Awat Logo"
  />

</NavLink>









        {/* MOBILE BUTTON */}


        <button

          className="menu-btn"

          onClick={()=>setMenuOpen(!menuOpen)}

        >

          ☰

        </button>









        {/* LINKS */}



        <div 

          className={`nav-links ${menuOpen ? "active":""}`}

        >



          <NavLink 
            to="/"
            onClick={()=>setMenuOpen(false)}
          >

            {t("navbar.home")}

          </NavLink>





          <NavLink 
            to="/about"
            onClick={()=>setMenuOpen(false)}
          >

            {t("navbar.about")}

          </NavLink>





          <NavLink 
            to="/skills"
            onClick={()=>setMenuOpen(false)}
          >

            {t("navbar.skills")}

          </NavLink>





          <NavLink 
            to="/projects"
            onClick={()=>setMenuOpen(false)}
          >

            {t("navbar.projects")}

          </NavLink>





          <NavLink 
            to="/contact"
            onClick={()=>setMenuOpen(false)}
          >

            {t("navbar.contact")}

          </NavLink>








          {/* LANGUAGE */}



          <div className="language">


            <button

              className="language-btn"

              onClick={()=>
                setLanguageOpen(!languageOpen)
              }

            >

              {t("navbar.language")}

            </button>





            {

              languageOpen && (


                <div className="language-menu">


                  <button
                    onClick={()=>changeLanguage("en")}
                  >

                    English

                  </button>



                  <button
                    onClick={()=>changeLanguage("ku")}
                  >

                    کوردی

                  </button>




                  <button
                    onClick={()=>changeLanguage("ar")}
                  >

                    العربية

                  </button>



                </div>


              )

            }



          </div>






        </div>






      </div>


    </nav>


  );


}


export default Navbar;