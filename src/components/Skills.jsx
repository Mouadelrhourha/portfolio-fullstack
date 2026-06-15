import { motion } from "framer-motion";

const skillsData = [
    {
        category: "Frontend",
        icon: "⚛️",
        description: "Technologies modernes pour des interfaces réactives",
        skills: [
            { name: "React", level: 95 },
            { name: "Next.js", level: 90 },
            { name: "TypeScript", level: 92 },
            { name: "Tailwind CSS", level: 95 },
            { name: "Framer Motion", level: 88 },
            { name: "Vue.js", level: 85 },
            { name: "Redux", level: 90 },
            { name: "GraphQL", level: 82 },
        ],
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-500/10",
    },
    {
        category: "Backend",
        icon: "🔧",
        description: "APIs robustes et scalables",
        skills: [
            { name: "Node.js", level: 93 },
            { name: "Express.js", level: 92 },
            { name: "MongoDB", level: 88 },
            { name: "PostgreSQL", level: 90 },
            { name: "REST API", level: 95 },
            { name: "Kafka", level: 85 },
            { name: "Socket.io", level: 87 },
            { name: "JWT Auth", level: 93 },
        ],
        color: "from-purple-500 to-pink-500",
        bgColor: "bg-purple-500/10",
    },
    {
        category: "DevOps & Tools",
        icon: "🛠️",
        description: "Infrastructure et déploiement",
        skills: [
            { name: "Docker", level: 89 },
            { name: "Kubernetes", level: 80 },
            { name: "Git/GitHub", level: 95 },
            { name: "CI/CD", level: 87 },
            { name: "AWS", level: 85 },
            { name: "Vite", level: 92 },
            { name: "webpack", level: 88 },
            { name: "npm/yarn", level: 94 },
        ],
        color: "from-orange-500 to-red-500",
        bgColor: "bg-orange-500/10",
    },
    {
        category: "Databases & Caching",
        icon: "💾",
        description: "Gestion des données et performance",
        skills: [
            { name: "MongoDB", level: 88 },
            { name: "PostgreSQL", level: 90 },
            { name: "Redis", level: 86 },
            { name: "Firestore", level: 82 },
            { name: "Elasticsearch", level: 81 },
            { name: "DynamoDB", level: 79 },
            { name: "MySQL", level: 87 },
            { name: "Cassandra", level: 75 },
        ],
        color: "from-green-500 to-emerald-500",
        bgColor: "bg-green-500/10",
    },
];


export default function Skills() {
    return (
        <section id="skills" className="relative py-24">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 right-10 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-10">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        Compétences &
                        <br />
                        <span className="gradient-text">Technologies</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        Maîtrise des technologies modernes et des meilleures pratiques de développement web.
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {skillsData.map((skillGroup, idx) => (
                        <motion.div
                            key={skillGroup.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="group"
                        >
                            <div className={`card h-full ${skillGroup.bgColor} border-white/10 hover:border-white/30 hover:shadow-glow-purple transition-all`}>
                                {/* Category Header */}
                                <div className="flex items-start justify-between mb-6 pb-6 border-b border-white/10">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className={`text-4xl p-3 rounded-lg bg-gradient-to-br ${skillGroup.color} flex items-center justify-center w-14 h-14`}>
                                                {skillGroup.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold">{skillGroup.category}</h3>
                                                <p className="text-xs text-gray-500 mt-1">{skillGroup.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Skills with Progress Bars */}
                                <div className="space-y-4">
                                    {skillGroup.skills.map((skill, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            viewport={{ once: true }}
                                            className="group/skill"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-medium text-gray-300 group-hover/skill:text-purple-400 transition">{skill.name}</span>
                                                <span className="text-xs text-gray-500">{skill.level}%</span>
                                            </div>
                                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    transition={{ delay: i * 0.05 + 0.1, duration: 0.8 }}
                                                    viewport={{ once: true }}
                                                    className={`h-full bg-gradient-to-r ${skillGroup.color} rounded-full`}
                                                ></motion.div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>




                {/* Skills Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-8 text-center"
                >
                    <h3 className="text-2xl font-bold mb-4">🎯 Spécialités</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            "Full Stack Development",
                            "Real-time Applications",
                            "Microservices Architecture",
                            "Cloud Deployment",
                            "Performance Optimization",
                            "Scalable Systems",
                            "API Design",
                            "DevOps",
                        ].map((specialty, idx) => (
                            <motion.span
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                whileHover={{ scale: 1.1 }}
                                className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold shadow-lg cursor-default"
                            >
                                {specialty}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}