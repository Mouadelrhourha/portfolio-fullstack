import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Portfolio() {
    const [activeNav, setActiveNav] = useState("accueil");

    return (
        <div className="bg-[#070A12] text-white min-h-screen overflow-x-hidden">
            {/* Background Decorations */}
            <div className="fixed inset-0 -z-20 opacity-40">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            </div>

            <Navbar activeNav={activeNav} setActiveNav={setActiveNav} />
            <Hero />
            <Projects />
            <Skills />
            <Contact />
            <Footer />
        </div>
    );
}