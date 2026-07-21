import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Home.css";


function Home(){


  const { t } = useTranslation();



  return (

    <section className="home">


      <div className="home-container">





        {/* LEFT CONTENT */}


        <motion.div

          className="hero-content"

          initial={{
            opacity:0,
            x:-60
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:.8
          }}

        >



          <h1>

            {t("hero.title")}

          </h1>





          <h2>

            {t("hero.subtitle")}

          </h2>






          <p>

            {t("hero.description")}

          </p>







          <div className="hero-buttons">



            <Link 

              to="/contact"

              className="primary-btn"

            >

              {t("hero.hire")}

            </Link>






            <Link 

              to="/projects"

              className="secondary-btn"

            >

              {t("hero.projects")}

            </Link>



          </div>





        </motion.div>









        {/* RIGHT IMAGE */}



        <motion.div


          className="hero-image"


          initial={{

            opacity:0,

            scale:.8

          }}


          animate={{

            opacity:1,

            scale:1

          }}


          transition={{

            duration:1

          }}



        >




          <div className="image-wrapper">


            <img

              src="/images/profile.png"

              alt="Awat Profile"

            />


          </div>





        </motion.div>








      </div>



    </section>


  );

}



export default Home;