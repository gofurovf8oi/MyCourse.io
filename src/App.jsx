import React from "react";
import "./App.css";
import Header from "./Components/Header/Header.jsx";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Sidaber from "./Components/Sidaber/Sidaber.jsx";
import Section from "./Components/Section/Section.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import Shop from "./Components/Shop/Shop.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      {/* HEADER har doim chiqadi */}
      <Header />

      {/* ROUTES sahifalar */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Sidaber />
              <Section />
            </>
          }
        />
        <Route path="/shop" element={<Shop />} />
      </Routes>

      {/* FOOTER har doim chiqadi */}
      <Footer />
    </Router>
  );
}

export default App;
