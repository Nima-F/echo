import Header from "../common/Header";
import Footer from "../common/Footer";
import SpecialDiscounts from "../common/SpecialDiscounts";
import Sidebar from "../common/Sidebar";

const MainLayout = ({ children }) => (
  <div className="flex">
    <div className="flex-1">
      <Header />
      <Sidebar />
      <SpecialDiscounts />
      <br />
      <main className="p-6">{children}</main>
      <Footer />
    </div>
  </div>
);

export default MainLayout;
