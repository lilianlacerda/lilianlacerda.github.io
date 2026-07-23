import { ToastContainer } from "react-toastify";
import Footer from "./components/footer/Footer";
import NavBar from "./components/navBar/NavBar";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Home from "./pages/home/Home";
import Projects from "./pages/projects/Projects";

function App() {
  return (
    <>
      <ToastContainer />
      <NavBar />
      <Home />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
