import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Gallery from "./Gallery";
import Cards from "./Cards";
import Blog from "./Blog";
import Contact from "./Contact";
import Navs from "./nav";
import Footer from "./footer";

export default function App() {
  return (
    <Router>
     <Navs />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/Cards" element={<Cards/>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        
      </Routes>
      <Footer />
    </Router>
  );
}
