import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Projects.css";

function Projects() {
  const { t } = useTranslation();

  const projects = t("projects.list", { returnObjects: true });

  return (
    <section id="projects" className="projects-page">
      <div className="projects-container">

        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h1>{t("projects.title")}</h1>

          {/* ✅ ALSO TRANSLATE THIS TEXT */}
          <p>{t("projects.subtitle")}</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="project-number">
                0{index + 1}
              </div>

              <h2>{project.name}</h2>

              <p>{project.desc}</p>

              <div className="technology-list">
                {project.technologies?.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github}>{t("github")}</a>
                <a href={project.demo}>{t("demo")}</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;