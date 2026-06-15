import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
    const [formStatus, setFormStatus] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Validation
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            setFormStatus("❌ Veuillez remplir tous les champs");
            setIsLoading(false);
            setTimeout(() => setFormStatus(""), 3000);
            return;
        }

        // Simulation d'envoi
        setTimeout(() => {
            setFormStatus("✓ Message envoyé avec succès! Je vous répondrai très bientôt.");
            setIsLoading(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
            e.target.reset();
            setTimeout(() => setFormStatus(""), 4000);
        }, 1500);
    };

    const contactMethods = [
        {
            icon: "📧",
            title: "Email",
            description: "Réponse rapide garantie",
            contact: "mouad.elrhourha@gmail.com",
            link: "mailto:mouad.elrhourha@gmail.com",
            time: "< 24h",
        },
        {
            icon: "💼",
            title: "LinkedIn",
            description: "Connectez-vous professionnel",
            contact: "Mouad El Rhourha",
            link: "https://www.linkedin.com/in/mouad-elrhourha",
            time: "Instantané",
        },
        {
            icon: "💬",
            title: "Message Rapide",
            description: "Via formulaire ci-dessous",
            contact: "Formulaire",
            link: "#contact-form",
            time: "Prioritaire",
        },
    ];

    const benefits = [
        { icon: "⚡", title: "Réactivité", description: "Réponse rapide et efficace" },
        { icon: "🎯", title: "Expertise", description: "Solutions adaptées à vos besoins" },
        { icon: "💎", title: "Qualité", description: "Travail professionnel garanti" },
        { icon: "🚀", title: "Rapidité", description: "Mise en place rapide du projet" },
    ];

    const services = [
        "Consultation & Audit",
        "Développement Full Stack",
        "API & Backend",
        "Support & Maintenance",
        "Performance Optimization",
        "Déploiement Cloud",
    ];

    const responseMetrics = [
        { label: "Temps de réponse moyen", value: "< 24h", icon: "⏱️" },
        { label: "Disponibilité", value: "24/7", icon: "🌍" },
        { label: "Taux de satisfaction", value: "99%", icon: "⭐" },
    ];

    return (
        <section id="contact" className="relative py-24 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse animation-delay-2000"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 md:px-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="gradient-text">Collaborons</span>
                        <br />
                        sur votre projet
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Vous avez une idée innovante? Je suis prêt à transformer votre vision en réalité. Prenez contact pour discuter de vos besoins et objectifs.
                    </p>
                </motion.div>

                {/* Quick Contact Methods */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {contactMethods.map((method, idx) => (
                        <motion.a
                            key={idx}
                            href={method.link}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="group card hover:shadow-glow-purple cursor-pointer"
                        >
                            <div className="text-5xl mb-4 group-hover:scale-110 transition">{method.icon}</div>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition">{method.title}</h3>
                            <p className="text-gray-500 text-sm mb-3">{method.description}</p>
                            <p className="text-purple-400 font-semibold text-sm break-all">{method.contact}</p>
                            <div className="mt-3 pt-3 border-t border-white/10 text-xs flex items-center justify-between">
                                <span className="text-gray-500">⏱️ {method.time}</span>
                                <span className="text-purple-400">→</span>
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* Benefits Section - NEW */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-4 gap-4 mb-16"
                >
                    {benefits.map((benefit, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -3 }}
                            className="p-4 rounded-lg glass border border-white/10 text-center group"
                        >
                            <div className="text-3xl mb-2 group-hover:scale-125 transition">{benefit.icon}</div>
                            <h4 className="font-bold text-sm mb-1 group-hover:text-purple-400 transition">{benefit.title}</h4>
                            <p className="text-xs text-gray-500">{benefit.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Main Form Section */}
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-2"
                        id="contact-form"
                    >
                        <div className="mb-4">
                            <h3 className="text-2xl font-bold mb-2">Envoyez-moi un message</h3>
                            <p className="text-gray-500 text-sm">Remplissez le formulaire ci-dessous et je vous répondrai rapidement.</p>
                        </div>

                        <motion.form
                            onSubmit={handleSubmit}
                            className="card space-y-6 h-full"
                        >
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                                        Votre nom *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Jean Dupont"
                                        required
                                        className="input-field w-full"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                                        Votre email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="jean@example.com"
                                        required
                                        className="input-field w-full"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">
                                    Sujet du projet *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Ex: Application mobile, Site web, API REST..."
                                    required
                                    className="input-field w-full"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">
                                    Détails du projet *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Décrivez votre projet, vos besoins, votre budget, délais..."
                                    required
                                    rows="6"
                                    className="input-field w-full resize-none"
                                ></textarea>
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isLoading}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full btn-primary flex items-center justify-center gap-2 font-semibold transition ${
                                    isLoading ? "opacity-60 cursor-not-allowed" : "shadow-glow-purple"
                                }`}
                            >
                                {isLoading ? (
                                    <>
                                        <motion.span
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 1 }}
                                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                        ></motion.span>
                                        Envoi en cours...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        Envoyer le message
                                    </>
                                )}
                            </motion.button>

                            {formStatus && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`p-4 rounded-lg text-center text-sm font-medium ${
                                        formStatus.includes("❌")
                                            ? "bg-red-500/20 border border-red-500/50 text-red-400"
                                            : "bg-green-500/20 border border-green-500/50 text-green-400"
                                    }`}
                                >
                                    {formStatus}
                                </motion.div>
                            )}
                        </motion.form>
                    </motion.div>

                    {/* Sidebar Information */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {/* Response Metrics */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="card bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-purple-500/50"
                        >
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                ⚡ Engagement
                            </h3>
                            <div className="space-y-4">
                                {responseMetrics.map((metric, idx) => (
                                    <div key={idx} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-lg">{metric.icon}</span>
                                            <p className="text-xs text-gray-500">{metric.label}</p>
                                        </div>
                                        <p className="text-2xl font-bold text-purple-400">{metric.value}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Services Card - IMPROVED */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="card border-blue-500/30 bg-blue-500/5"
                        >
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                🎯 Services offerts
                            </h3>
                            <ul className="space-y-3 text-sm">
                                {services.map((service, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-3 group cursor-default"
                                    >
                                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-purple-600/30 text-purple-300 text-xs font-bold group-hover:bg-purple-600/50 transition">
                                            ✓
                                        </span>
                                        <span className="text-gray-400 group-hover:text-purple-400 transition">{service}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Trust Badge */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="card text-center bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30"
                        >
                            <p className="text-3xl mb-2">🏆</p>
                            <h4 className="font-bold text-sm mb-1">Développeur de confiance</h4>
                            <p className="text-xs text-gray-500">Travail professionnel garanti</p>
                            <p className="text-xs text-yellow-400 mt-2 font-semibold">Résultats mesurables</p>
                        </motion.div>
                    </motion.div>
                </div>

                {/* CTA After Form */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-purple-600/20 via-transparent to-blue-600/20 border border-purple-500/30 text-center"
                >
                    <h3 className="text-2xl font-bold mb-3">
                        🚀 Prêt à démarrer votre projet?
                    </h3>
                    <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                        Ne savez pas comment commencer? Pas de problème! J'offre une consultation gratuite de 30 minutes pour discuter de vos besoins et définir la meilleure approche pour votre projet.
                    </p>
                    <motion.a
                        href="mailto:mouad.elrhourha@gmail.com?subject=Consultation%20Gratuite&body=Bonjour%20Mouad%2C%0A%0AJe%20souhaiterais%20discuter%20d'une%20consultation%20gratuite%20pour%20mon%20projet."
                        whileHover={{ scale: 1.05 }}
                        className="inline-block px-8 py-3 btn-primary shadow-glow-purple font-semibold"
                    >
                        📅 Réserver une consultation gratuite
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}