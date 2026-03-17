import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import AboutSection from "./components/AboutSection";
import WhatWeOffer from "./components/WhatWeOffer";
import GallerySection from "./components/GallerySection";
import ActivitiesSection from "./components/ActivitiesSection";
import LatestNewsSection from "./components/LatestNewsSection";
import EnrollCTA from "./components/EnrollCTA";
import Footer from "./components/Footer";
import NoticeHoliday from "./components/NoticeHoliday";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Contacts from "./pages/Contacts";
import EnrollForm from "./components/EnrollForm";
import EarlyEducation from "./pages/EarlyEducation";
import NoticePage from "./pages/NoticePage";
import HolidayPage from "./pages/HolidayPage";

function Home() {
  return (
    <>
      <Hero />
      <Programs />
      <AboutSection />
      <WhatWeOffer />
      <GallerySection />
      <ActivitiesSection />
      <EnrollCTA />
      <NoticeHoliday />
      <LatestNewsSection />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/enroll" element={<EnrollForm />} />
        <Route path="/earlyeducation" element={<EarlyEducation />} />
        <Route path="/notices" element={<NoticePage />} />
        <Route path="/holidays" element={<HolidayPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
