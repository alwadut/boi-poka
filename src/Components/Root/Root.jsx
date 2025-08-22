import { Route, Router, Routes } from "react-router";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Home from "../../Pages/Home";
import Contact from "../../Pages/Contact";
import About from "../../Pages/About";
import ErrorPage from "../../Pages/ErrorPage";
import BookDetails from "../BookDetail/BookDetails";

const Root = () => {



  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />      
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/books/:bookId" element={<BookDetails />} />



        {/* errorPage  */}
        <Route path="*" element={<ErrorPage />} />      
      </Routes>
      <Footer />
    </div>
  );
};

export default Root;
