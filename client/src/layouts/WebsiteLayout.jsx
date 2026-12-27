import { Outlet } from "react-router-dom";
import TopBar from "../ui/TopBar";
import Navbar from "../ui/Navbar";
import Footer from "../ui/Footer";

function WebsiteLayout() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default WebsiteLayout;
