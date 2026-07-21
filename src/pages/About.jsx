import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./About.css";


function About(){


  const { t } = useTranslation();



  const experience = t("experience.items", {
    returnObjects:true
  });



  return (


    <section id="about" className="about-page">


      <div className="about-container">





        {/* TITLE */}


        <motion.div

          className="about-header"

          initial={{

            opacity:0,

            y:40

          }}

          whileInView={{

            opacity:1,

            y:0

          }}

          transition={{

            duration:.7

          }}

          viewport={{

            once:true

          }}

        >


          <h1>

            {t("about.title")}

          </h1>


        </motion.div>








        {/* ABOUT CONTENT */}



        <div className="about-grid">





          <motion.div

            className="about-text"


            initial={{

              opacity:0,

              x:-50

            }}


            whileInView={{

              opacity:1,

              x:0

            }}


            transition={{

              duration:.7

            }}


            viewport={{

              once:true

            }}



          >



            <p>

              {t("about.text")}

            </p>






            <div className="about-info">


              <div>


                <h3>

                  🎓

                </h3>


                <p>

                  {t("about.education")}

                </p>


              </div>





              <div>


                <h3>

                  📍

                </h3>


                <p>

                  {t("about.location")}

                </p>


              </div>



            </div>






          </motion.div>









          {/* EXPERIENCE */}



          <motion.div


            className="experience-box"



            initial={{

              opacity:0,

              x:50

            }}



            whileInView={{

              opacity:1,

              x:0

            }}



            transition={{

              duration:.7

            }}



            viewport={{

              once:true

            }}



          >




            <h2>

              {t("experience.title")}

            </h2>






            {

              experience.map((item,index)=>(



                <div

                  className="experience-item"

                  key={index}

                >


                  <span>

                    0{index+1}

                  </span>


                  <p>

                    {item}

                  </p>



                </div>



              ))

            }







          </motion.div>







        </div>






      </div>


    </section>


  );


}



export default About;