import { useTranslation } from "react-i18next";
import "./Footer.css";


function Footer(){


  const { t } = useTranslation();



  return (


    <footer className="footer">


      <div className="footer-container">






        {/* BRAND */}











        {/* LINKS */}



        <div className="footer-links">


          <h3>

            {t("footer.links")}

          </h3>



          <a href="/">

            {t("navbar.home")}

          </a>



          <a href="/about">

            {t("navbar.about")}

          </a>



          <a href="/projects">

            {t("navbar.projects")}

          </a>



          <a href="/contact">

            {t("navbar.contact")}

          </a>



        </div>









        {/* SOCIAL */}



        <div className="footer-social">


          <h3>

            {t("footer.social")}

          </h3>



          <a

            href="https://github.com/awat0810"

            target="_blank"

            rel="noreferrer"

          >

            GitHub

          </a>





          <a

            href="https://linkedin.com/in/awat-hamed"

            target="_blank"

            rel="noreferrer"

          >

            LinkedIn

          </a>





          <a

            href="mailto:awat.hamed@example.com"

          >

            Email

          </a>



        </div>








      </div>








      <div className="footer-bottom">


        <p>

          © {new Date().getFullYear()} Awat. {t("footer.rights")}

        </p>


      </div>







    </footer>


  );

}


export default Footer;