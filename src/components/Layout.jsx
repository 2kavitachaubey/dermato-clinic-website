import Header from "./Header";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
        {/*Outlet an empty slot. React Router puts the current page there. 
        On /about, the About page appears in that spot. */}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
