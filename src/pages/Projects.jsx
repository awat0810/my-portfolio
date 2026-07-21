import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Projects.css";


function Projects() {


  const { t } = useTranslation();



  const projects = [

    {
      title:"Hospital Management Dashboard",
      description:
      "A modern healthcare dashboard for managing patients, doctors, appointments and medical data.",
      technologies:[
        "React",
        "JavaScript",
        "CSS",
        "REST API"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"Rasul Medical System",
      description:
      "A full management system for hospitals including patients, surgeries, pharmacy and financial reports.",
      technologies:[
        "Laravel",
        "PHP",
        "MySQL",
        "Bootstrap"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"University Information System",
      description:
      "A web platform that provides university information and organized academic content.",
      technologies:[
        "Laravel",
        "MySQL",
        "HTML",
        "CSS"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"E-Commerce Application",
      description:
      "Responsive online shopping application with products, authentication and database integration.",
      technologies:[
        "React",
        "JavaScript",
        "API"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"Data Analysis Projects",
      description:
      "Data processing and analysis projects using Python, SQL and data visualization techniques.",
      technologies:[
        "Python",
        "SQL",
        "Pandas"
      ],
      github:"#",
      demo:"#"
    },


    {
      title:"Personal Portfolio",
      description:
      "A multilingual premium portfolio website supporting English, Kurdish and Arabic.",
      technologies:[
        "React",
        "i18next",
        "Framer Motion"
      ],
      github:"#",
      demo:"#"
    }

  ];





  return (

    <section id="projects" className="projects-page">


      <div className="projects-container">



        <motion.div

          className="projects-header"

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
            {t("projects.title")}
          </h1>


          <p>
            Building modern applications using
            clean code, modern technologies
            and user-focused design.
          </p>


        </motion.div>








        <div className="projects-grid">


        {
          projects.map((project,index)=>(


            <motion.article

              className="project-card"

              key={index}


              initial={{
                opacity:0,
                y:40
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              transition={{
                duration:.5,
                delay:index * .1
              }}


              viewport={{
                once:true
              }}


              whileHover={{
                y:-10
              }}

            >




              <div className="project-number">

                0{index+1}

              </div>





              <h2>

                {project.title}

              </h2>




              <p>

                {project.description}

              </p>






              <div className="technology-list">


                {
                  project.technologies.map((tech)=>(


                    <span key={tech}>

                      {tech}

                    </span>


                  ))
                }


              </div>








              <div className="project-links">


                <a href={project.github}>
                  GitHub
                </a>


                <a href={project.demo}>
                  Live Demo
                </a>


              </div>





            </motion.article>



          ))
        }


        </div>





      </div>


    </section>

  );

}


export default Projects;