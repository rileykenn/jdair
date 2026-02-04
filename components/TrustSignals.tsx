"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, HeartHandshake } from "lucide-react";

const signals = [
    {
        icon: ShieldCheck,
        title: "Licensed Experts",
        description: "Fully qualified and insured for residential & industrial projects.",
    },
    {
        icon: HeartHandshake,
        title: "Satisfaction Guaranteed",
        description: "We don't sign off until you're completely happy with the result.",
    },
    {
        icon: Award,
        title: "18+ Years Experience",
        description: "Decades of proven excellence in the Shoalhaven region.",
    },
];

export default function TrustSignals() {
    return (
        <section className="py-20 bg-white/5 border-y border-white/5 backdrop-blur-sm">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {signals.map((signal, idx) => (
                        <motion.div
                            key={signal.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="flex flex-col items-center text-center p-6 rounded-2xl bg-brand-navy/50 border border-white/5 hover:border-brand-orange/30 transition-colors group"
                        >
                            <div className="w-16 h-16 rounded-full bg-brand-orange/10 flex items-center justify-center mb-6 text-brand-orange group-hover:scale-110 transition-transform">
                                <signal.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{signal.title}</h3>
                            <p className="text-white/60">{signal.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
