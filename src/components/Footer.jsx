import { motion } from "framer-motion";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { label: "Accueil", href: "#home" },
        { label: "Projets", href: "#projects" },
        { label: "Compétences", href: "#skills" },
        { label: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
            ),
            url: "https://github.com/Mouadelrhourha",
            label: "GitHub",
            color: "hover:text-gray-300",
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.348c-.009.016-.021.032-.03.048h.03v-.048c.418-.645 1.162-1.554 2.829-1.554 2.064 0 3.61 1.347 3.61 4.245v5.607zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.704 0-.951.77-1.704 1.963-1.704 1.192 0 1.915.753 1.941 1.704 0 .946-.749 1.704-1.989 1.704zm1.58 11.597H3.635V9.859h3.282v10.593zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
            ),
            url: "https://www.linkedin.com/in/mouad-elrhourha",
            label: "LinkedIn",
            color: "hover:text-blue-400",
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.207-6.806-5.97 6.806H2.882l7.665-8.759L2.882 2.25h6.822l4.86 6.44L18.244 2.25zM17.2 20.445h1.828L5.97 3.75H4.04l13.16 16.695z"/>
                </svg>
            ),
            url: "https://twitter.com/mouadelrhourha",
            label: "Twitter",
            color: "hover:text-white",
        },
    ];

    const legalLinks = [
        { label: "Politique de confidentialité", href: "#" },
        { label: "Conditions d'utilisation", href: "#" },
        { label: "Mentions légales", href: "#" },
    ];

    const contactInfo = [
        { icon: "✉️", label: "mouad.elrhourha@gmail.com", href: "mailto:mouad.elrhourha@gmail.com" },
        { icon: "🌍", label: "Portfolio", href: "#home" },
    ];

    return (
        <footer className="relative border-t border-white/10 bg-gradient-to-b from-dark-400 via-dark-500 to-dark-500 backdrop-blur-sm">
            {/* Background Effect */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-10">
                {/* Main Content */}
                <div className="grid md:grid-cols-4 gap-8 py-16 mb-12">
                    {/* Brand & Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-1"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xl font-bold shadow-lg"
                            >
                                ME
                            </motion.div>
                            <div>
                                <h3 className="text-lg font-bold gradient-text">Mouad</h3>
                                <p className="text-xs text-gray-500">Full Stack Dev</p>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Développeur Full Stack passionné par la création d'expériences web exceptionnelles et scalables.
                        </p>
                        <p className="text-xs text-gray-500">
                            🚀 Transforming ideas into digital solutions
                        </p>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                            🔗 Liens rapides
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <motion.a
                                        href={link.href}
                                        whileHover={{ x: 5 }}
                                        className="text-gray-400 hover:text-purple-400 transition text-sm flex items-center gap-2"
                                    >
                                        <span>→</span>
                                        {link.label}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                            📧 Contact
                        </h4>
                        <ul className="space-y-3">
                            {contactInfo.map((info) => (
                                <li key={info.label}>
                                    <motion.a
                                        href={info.href}
                                        whileHover={{ x: 5 }}
                                        className="text-gray-400 hover:text-purple-400 transition text-sm"
                                    >
                                        <div className="flex items-center gap-2">
                                            <span>{info.icon}</span>
                                            <span>{info.label}</span>
                                        </div>
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                            🌐 Réseaux sociaux
                        </h4>
                        <div className="flex flex-wrap gap-3">
                            {socialLinks.map((social, idx) => (
                                <motion.a
                                    key={idx}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.2, y: -5, rotateZ: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`w-12 h-12 rounded-lg glass flex items-center justify-center text-gray-400 ${social.color} transition shadow-lg hover:shadow-glow-purple`}
                                    title={social.label}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-4">
                            Connectez-vous avec moi sur les réseaux sociaux
                        </p>
                    </motion.div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10"></div>

                {/* Bottom Section */}
                <div className="py-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Copyright */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-center md:text-left"
                        >
                            <p className="text-gray-500 text-sm">
                                © {currentYear} <span className="font-bold gradient-text">Mouad El Rhourha</span>. Tous droits réservés.
                            </p>
                        </motion.div>

                        {/* Legal Links */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="flex flex-wrap justify-center md:justify-end gap-6"
                        >
                            {legalLinks.map((link) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    whileHover={{ y: -2 }}
                                    className="text-gray-500 hover:text-gray-300 transition text-xs"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Tech Stack Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-8 pt-8 border-t border-white/5 text-center"
                    >
                        <p className="text-xs text-gray-600 mb-3">
                            Construit avec
                        </p>
                        <div className="flex justify-center flex-wrap gap-3">
                            {["React", "Node.js", "Tailwind", "Framer Motion", "Vite"].map((tech) => (
                                <motion.span
                                    key={tech}
                                    whileHover={{ scale: 1.1 }}
                                    className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 text-gray-400 hover:text-purple-300 transition cursor-default"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll to Top Button */}
            <motion.a
                href="#home"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white shadow-lg hover:shadow-glow-purple transition z-40"
                title="Retour au début"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m0 0l4 4m10 0v12m0 0l4-4m0 0l-4-4" />
                </svg>
            </motion.a>
        </footer>
    );
}