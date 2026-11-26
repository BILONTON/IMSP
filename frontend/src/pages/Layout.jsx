import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const Layout = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="d-flex flex-column" style={{ height: "100vh", overflow: "hidden" }}>

      <div className="flex-shrink-0">
        <Topbar onToggleSidebar={() => setShowSidebar(true)} />
      </div>

      <div className="d-flex flex-grow-1" style={{ overflow: "hidden" }}>

        <div
          className="d-none d-md-flex flex-column bg-white border-end shadow-sm flex-shrink-0"
          style={{ width: 240, overflowY: "auto", overflowX: "hidden" }}
        >
          <Sidebar show={showSidebar} onHide={() => setShowSidebar(false)} desktopOnly />
        </div>

        <main
          className="flex-grow-1 bg-light p-3 p-md-4"
          style={{ overflowY: "auto", overflowX: "hidden" }}
        >
          <Outlet />
        </main>

      </div>

      <div className="flex-shrink-0">
        <Footer />
      </div>

    </div>
  );
};

export default Layout;