import { useTranslation } from "react-i18next";

// Layout
import MainLayout from "./layouts/MainLayout";

// Sections
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import Footer from "./components/Footer";

function App() {

  const { i18n } = useTranslation();

  return (
    <MainLayout>

      <Home />

      <About />

      <Skills />

      <Projects />

      <Contact />

      <Footer />

    </MainLayout>
  );
}

export default App;