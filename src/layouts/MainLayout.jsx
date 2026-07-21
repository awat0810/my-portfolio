import Navbar from "../components/Navbar";
import "./MainLayout.css";

function MainLayout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      {children}
    </div>
  );
}

export default MainLayout;