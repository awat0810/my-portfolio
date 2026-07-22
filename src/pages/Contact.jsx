import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Contact.css";

function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="contact-page">
      <div className="contact-container">

        {/* HEADER */}
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h1>{t("contact.title")}</h1>
          <p>{t("contact.description")}</p>
        </motion.div>

        <div className="contact-content">

          {/* CONTACT INFO */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="info-card">
              <h3>{t("contact.emailTitle")}</h3>
              <a href="mailto:awathamyid@gmail.com">
                awathamyid@gmail.com
              </a>
            </div>

            <div className="info-card">
              <h3>LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/awat-hamed-a8b01431a/"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/awat-hamed
              </a>
            </div>

            <div className="info-card">
              <h3>GitHub</h3>
              <a
                href="https://github.com/awat0810"
                target="_blank"
                rel="noreferrer"
              >
                github.com/awat0810
              </a>
            </div>
          </motion.div>

          {/* NETLIFY FORM */}
          <motion.form
            className="contact-form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            action="/"
            onSubmit={() => alert("Message sent successfully!")}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* REQUIRED HIDDEN INPUT */}
            <input type="hidden" name="form-name" value="contact" />

            {/* HONEYPOT */}
            <p style={{ display: "none" }}>
              <label>
                Don’t fill this out if you're human:
                <input name="bot-field" />
              </label>
            </p>

            <input
              type="text"
              name="name"
              placeholder={t("contact.name")}
              required
            />

            <input
              type="email"
              name="email"
              placeholder={t("contact.email")}
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder={t("contact.message")}
              required
            />

            <button type="submit">
              {t("contact.send")}
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;