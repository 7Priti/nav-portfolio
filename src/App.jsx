import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import './App.css'
import Header from './Header'
import Home from './Home'
import Portfolio from './Portfolio'

function App() {

  return (
    <>

    <div style={{ display: "flex" }}>
        <Header />
       <div style={{ marginLeft: "20px", padding: "20px", width: "100%" , backgroundColor:"#f9fafb" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Portfolio" element={<Portfolio />} />
            <Route path="*" element={<Home />} />
          </Routes>
       </div>
      </div>

    </>
  )
}

export default App
