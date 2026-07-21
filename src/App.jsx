import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

// Layout
import MainLayout from "./layouts/MainLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";

import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import Footer from "./components/Footer";

function App() {
  const { i18n } = useTranslation();

 

  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route 
          path="/skills"
          element={<Skills />}
        />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;