import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

export default function RootLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Header />
      <main key={location.pathname} className="min-h-[70vh]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
