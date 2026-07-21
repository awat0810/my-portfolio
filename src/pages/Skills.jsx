import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Skills.css";


function Skills(){


  const { t } = useTranslation();



  const skills = t("skills.groups", {

    returnObjects:true

  });




  return (


    <section id="skills" className="skills-page">


      <div className="skills-container">






        <motion.div

          className="skills-header"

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

            {t("skills.title")}

          </h1>


        </motion.div>









        <div className="skills-grid">



          {


            skills.map((group,index)=>(



              <motion.div


                className="skill-card"


                key={index}



                initial={{

                  opacity:0,

                  y:50

                }}



                whileInView={{

                  opacity:1,

                  y:0

                }}



                transition={{

                  duration:.5,

                  delay:index*.1

                }}



                viewport={{

                  once:true

                }}



              >




                <h2>

                  {group.title}

                </h2>






                <div className="skill-list">


                  {


                    group.items.map((skill,i)=>(


                      <span

                        key={i}

                      >

                        {skill}

                      </span>


                    ))


                  }


                </div>





              </motion.div>



            ))


          }



        </div>






      </div>


    </section>


  );


}



export default Skills;