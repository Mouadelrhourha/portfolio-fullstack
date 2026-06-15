import { motion } from "framer-motion";
import me from "../assets/me.jpg";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-40 left-10 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
                <div className="absolute bottom-40 right-10 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse animation-delay-2000"></div>
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center"
            >
                {/* Left Content */}
                <motion.div variants={itemVariants} className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="inline-block">
                        <span className="px-4 py-2 rounded-full bg-purple-600/20 border border-purple-500/50 text-purple-300 text-sm font-semibold">
                            👋 Bienvenue à bord
                        </span>
                    </motion.div>

                    <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                        Développeur
                        <br />
                        <span className="gradient-text">Full Stack</span>
                        <br />
                        Créatif
                    </h1>

                    <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                        Je crée des applications web modernes, performantes et scalables. Avec une expertise en React, Node.js et MongoDB, je transforme vos idées en produits exceptionnels.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <motion.a href="#projects" whileHover={{ scale: 1.05 }} className="btn-primary shadow-glow-purple">
                            Voir mes projets
                        </motion.a>
                        <motion.a href="#contact" whileHover={{ scale: 1.05 }} className="btn-secondary">
                            Me contacter
                        </motion.a>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-6 pt-8 border-t border-white/10">

                        {[
                            {
                                icon: (
                                    <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                    </svg>
                                ),
                                url: "https://github.com/Mouadelrhourha",
                                label: "GitHub"
                            },
{
    icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.348c-.009.016-.021.032-.03.048h.03v-.048c.418-.645 1.162-1.554 2.829-1.554 2.064 0 3.61 1.347 3.61 4.245v5.607zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.704 0-.951.77-1.704 1.963-1.704 1.192 0 1.915.753 1.941 1.704 0 .946-.749 1.704-1.989 1.704zm1.58 11.597H3.635V9.859h3.282v10.593zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
    ),
    url: "https://www.linkedin.com/in/mouad-elrhourha",
    label: "LinkedIn"
},                            { icon: "𝕏", url: "https://twitter.com/mouadelrhourha", label: "Twitter" },
                        ].map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, y: -5 }}
                                className="w-12 h-12 rounded-lg glass flex items-center justify-center text-xl hover:glow-purple transition"
                                title={social.label}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Right Image */}
                <motion.div variants={itemVariants} className="relative h-96 md:h-full flex items-center justify-center">
                    <motion.div
                        animate={{ y: 20 }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-3xl blur-2xl opacity-20"></div>
                        <div className="relative w-80 h-80 rounded-3xl bg-gradient-to-tr from-purple-600 to-blue-500 p-1 overflow-hidden shadow-glow-purple">
                            <div className="w-full h-full rounded-3xl overflow-hidden bg-[#0B0F1A]">
                                <img src={me} alt="Mouad El Rhourha" className="w-full h-full object-cover" loading="lazy" />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
                <div className="w-6 h-10 border-2 border-purple-500 rounded-full flex justify-center p-2">
                    <span className="w-1 h-2 bg-purple-500 rounded-full"></span>
                </div>
            </motion.div>
        </section>
    );
}