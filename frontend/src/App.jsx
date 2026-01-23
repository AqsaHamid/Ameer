import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Footer from "./components/layout/Footer";
import Contact from "./pages/Contact";
import ContactCard from "./components/ui/ContactCard";
function App() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Contact />
    </div>
  );
}

export default App;
