import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "E-commerce Full Stack",
        desc: "Plateforme e-commerce complète avec système de paiement Stripe, gestion d'inventaire en temps réel et tableau de bord administrateur.",
        stack: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
        github: "https://github.com/Mouadelrhourha/ecommerce",
        demo: "https://ecommerce-demo.vercel.app",
        icon: "🛒",
        color: "from-red-500 to-orange-500",
        stats: { users: "5K+", rating: "4.8★" }
    },
    {
        id: 2,
        title: "Task Manager Pro",
        desc: "Application collaborative avec authentification JWT, notifications temps réel et synchronisation cloud multi-appareils.",
        stack: ["React", "Express", "PostgreSQL", "Socket.io", "JWT"],
        github: "https://github.com/Mouadelrhourha/task-manager",
        demo: "https://task-manager-demo.vercel.app",
        icon: "✓",
        color: "from-green-500 to-emerald-500",
        stats: { users: "3K+", rating: "4.9★" }
    },
    {
        id: 3,
        title: "Analytics Dashboard",
        desc: "Tableau de bord analytique personnalisable avec graphiques dynamiques, export PDF et intégration API tierces.",
        stack: ["React", "Chart.js", "Node.js", "PostgreSQL", "Recharts"],
        github: "https://github.com/Mouadelrhourha/analytics",
        demo: "https://analytics-demo.vercel.app",
        icon: "📊",
        color: "from-blue-500 to-cyan-500",
        stats: { users: "2K+", rating: "4.7★" }
    },
    {
        id: 4,
        title: "Chat Application",
        desc: "Application de messagerie en temps réel avec WebSocket, chiffrement end-to-end et support des fichiers multimédias.",
        stack: ["React", "Node.js", "Socket.io", "MongoDB", "Encryption"],
        github: "https://github.com/Mouadelrhourha/chat-app",
        demo: "https://chat-demo.vercel.app",
        icon: "💬",
        color: "from-purple-500 to-pink-500",
        stats: { users: "8K+", rating: "4.9★" }
    },
    {
        id: 5,
        title: "AI Content Generator",
        desc: "Générateur de contenu alimenté par l'IA avec intégration OpenAI, gestion de templates et export multi-formats.",
        stack: ["React", "Next.js", "OpenAI API", "TypeScript", "Tailwind"],
        github: "https://github.com/Mouadelrhourha/ai-content",
        demo: "https://ai-content-generator.vercel.app",
        icon: "🤖",
        color: "from-indigo-500 to-violet-500",
        stats: { users: "12K+", rating: "4.8★" }
    },
    {
        id: 6,
        title: "Social Media Manager",
        desc: "Plateforme de gestion des réseaux sociaux avec calendrier de publication, analytics et outils de collaboration.",
        stack: ["React", "Node.js", "PostgreSQL", "Redis", "AWS"],
        github: "https://github.com/Mouadelrhourha/social-manager",
        demo: "https://social-manager.vercel.app",
        icon: "📱",
        color: "from-yellow-500 to-orange-500",
        stats: { users: "6K+", rating: "4.8★" }
    },
];

export default function Projects() {
    return (
        <section id="projects" className="relative py-24 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-20 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
                <div className="absolute bottom-0 right-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-10">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        Projets
                        <br />
                        <span className="gradient-text">Exceptionnels</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        Une sélection de mes projets les plus impactants, montrant ma capacité à créer des solutions complètes et scalables du front-end au back-end.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="group relative card hover:shadow-glow-purple overflow-hidden"
                        >
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            {/* Content */}
                            <div className="relative z-10">
                                {/* Icon & Links Header */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center text-4xl shadow-lg`}>
                                        {project.icon}
                                    </div>
                                    <div className="flex gap-2">
                                        {/* GitHub Link */}
                                        <motion.a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.15, rotate: 5 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:glow-purple transition backdrop-blur-md"
                                            title="Voir le code"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                            </svg>
                                        </motion.a>

                                        {/* Demo Link */}
                                        <motion.a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.15, rotate: -5 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:glow-purple transition backdrop-blur-md"
                                            title="Voir la démo"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </motion.a>
                                    </div>
                                </div>

                                {/* Title & Description */}
                                <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition line-clamp-2">{project.title}</h3>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3">{project.desc}</p>

                                {/* Stats */}
                                <div className="flex gap-4 mb-4 pb-4 border-b border-white/10">
                                    <div className="text-sm">
                                        <span className="text-gray-500">Utilisateurs:</span>
                                        <p className="text-purple-400 font-semibold">{project.stats.users}</p>
                                    </div>
                                    <div className="text-sm">
                                        <span className="text-gray-500">Notation:</span>
                                        <p className="text-yellow-400 font-semibold">{project.stats.rating}</p>
                                    </div>
                                </div>

                                {/* Stack */}
                                <div className="flex flex-wrap gap-2">
                                    {project.stack.map((tech, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: i * 0.05 }}
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            className="px-3 py-1 text-xs bg-gradient-to-r from-purple-600/30 to-blue-600/30 text-purple-200 rounded-full border border-purple-500/50 hover:border-purple-400 transition cursor-default"
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <p className="text-gray-400 mb-4">Vous voyez un projet qui vous intéresse ?</p>
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        className="inline-block px-8 py-3 btn-primary shadow-glow-purple font-semibold"
                    >
                        Discutons de votre projet
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}