import React from "react";
// import AnimatedCard from "./components/AnimatedCard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Input from "./pages/Input";
function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Input />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;