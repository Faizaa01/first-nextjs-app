import Footer from "../components/Footer";
import Navbar from "../components/Navbar";


export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[80vh]">{children}</main>
      <Footer />
    </>
  );
}