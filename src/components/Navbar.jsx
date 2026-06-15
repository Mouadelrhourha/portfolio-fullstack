import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar({ activeNav, setActiveNav }) {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: "Accueil", href: "#home" },
        { name: "Projets", href: "#projects" },
        { name: "Compétences", href: "#skills" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 w-full z-50 glass-dark border-b border-white/10"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
                {/* Logo */}
                <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-lg font-bold">
                        ME
                    </div>
                    <span className="text-lg font-bold hidden md:block gradient-text">Mouad El Rhourha</span>
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <motion.a
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveNav(item.name.toLowerCase())}
                            whileHover={{ scale: 1.05 }}
                            className={`text-sm font-medium transition-all relative group ${
                                activeNav === item.name.toLowerCase()
                                    ? "gradient-text"
                                    : "text-gray-300 hover:text-purple-400"
                            }`}
                        >
                            {item.name}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                        </motion.a>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary hidden md:block text-sm shadow-glow-purple"
                >
                    Engagez-moi
                </motion.a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5"
                >
                    <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                    <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? "opacity-0" : ""}`}></span>
                    <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden glass border-t border-white/10"
                >
                    <div className="px-6 py-4 space-y-4">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => {
                                    setActiveNav(item.name.toLowerCase());
                                    setIsOpen(false);
                                }}
                                className="block text-sm font-medium text-gray-300 hover:text-purple-400 transition"
                            >
                                {item.name}
                            </a>
                        ))}
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            className="btn-primary block text-center text-sm"
                        >
                            Engagez-moi
                        </motion.a>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
}