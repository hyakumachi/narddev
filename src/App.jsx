import "./App.css";
import Certificates from "./components/Certificates/Certificates";
import About from "./components/About/About";
import Navbar from "./components/Navbar/Navbar";
import TechStack from "./components/TechStack/TechStack";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Featured from "./components/Featured/Featured";
import Contact from "./components/Contact/Contact";

function App({ page = "home" }) {
  return (
    <>
      <Navbar page={page} />
      {page === "certificates" ? (
        <main className="pt-[75px]">
          <Certificates />
        </main>
      ) : page === "projects" ? (
        <main className="pt-[75px]">
          <Featured showAll />
        </main>
      ) : (
        <main className="flex flex-col gap-10">
          <About />
          <TechStack />
          <Experience />
          <Featured />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  );
}

export default App;
