
import { Routes, Route } from "react-router-dom";

import Hero from "./Component/Hero/Hero";
import Quickservice from "./Component/Hero/Quickservice";
import NavBar from "./Component/Navbar/NavBar";
import Quicknews from "./Component/Hero/Quicknews.jsx";
import Category from "./Component/Hero/Category.jsx";
import UpcommingEvent from "./Component/Hero/UpcommingEvent.jsx";
import Footer from "./Component/Hero/Footer.jsx";

import File from "./Component/Aboutus/File.jsx";

import Employee from "./Employees/Employee";
import Activedoctor from "./Employees/Activedoctor";

import Notice from "./Notice/Notice.jsx";
import News from "./News/News";

import Events from "./Karyakram/Events.jsx";
import Places from "./Karyakram/Places.jsx";

function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <Quickservice />
      <Quicknews />
      <Category />
      <UpcommingEvent />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<File />} />
      <Route path="/Employee" element={<Employee />} />
      <Route path="/Activedoctor" element={<Activedoctor />} />
      <Route path="/Notice" element={<Notice />} />
      <Route path="/News" element={<News />} />
      <Route path="/events" element={<Events />} />
      <Route path="/places" element={<Places />} />
    </Routes>
  );
}

export default App;
