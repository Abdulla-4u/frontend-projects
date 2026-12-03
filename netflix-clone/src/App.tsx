import Faq from "./components/Sections/Faq";
import Footer from "./components/Sections/Footer";
import Hero from "./components/Sections/Hero";
import Navbar from "./components/Sections/Navbar";
import NewTrending from "./components/Trending/NewTrending";
import Overview from "./components/Sections/Overview";
import "./index.css";

const App = () => {
  return (
    <div className="relative min-h-screen w-full bg-black">
    <Navbar />
    <Hero />
  
    <div className="curve-container">
      <div className="netflix-curve" />
    </div>
  
    <NewTrending/>
    <Overview />
    <Faq />
    <Footer />
  </div>
  );
};

export default App;
