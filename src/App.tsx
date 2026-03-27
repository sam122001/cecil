import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Sustainability from "./pages/Sustainability";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const pageTitle = "Cecil Exports";
    const pageTitles: Record<string, string> = {
      home: `${pageTitle} - Premium Quality Garment Exports`,
      about: `About Us - ${pageTitle}`,
      sustainability: `Sustainability - ${pageTitle}`,
      certifications: `Certifications - ${pageTitle}`,
      contact: `Contact Us - ${pageTitle}`,
    };
    document.title = pageTitles[currentPage] || pageTitle;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={handleNavigate} />;
      case "about":
        return <About />;
      // case "sustainability":
      //   return <Sustainability />;
      // case "certifications":
      //   return <Certifications />;
      case "contact":
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
