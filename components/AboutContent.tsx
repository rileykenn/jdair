"use client";

import { motion } from "framer-motion";

export default function AboutContent() {
    return (
        <section id="about" className="py-24 relative bg-brand-navy border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Main Company Profile */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-brand-orange font-bold text-sm tracking-widest uppercase mb-4">Who We Are</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            A Legacy of Precision & Power
                        </h3>
                        <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                            <p>
                                JD Air - Electrical & Air Conditioning is a premier Australian-owned infrastructure firm specializing in high-performance electrical and climate control solutions. With over 18 years of operational excellence, we have established ourselves as the authoritative choice for residential, commercial, and industrial projects across the Shoalhaven, Illawarra, and Southern Highlands regions.
                            </p>
                            <p>
                                Our reputation is built on a foundation of uncompromised quality. We don't just install systems; we engineer environments. From luxury new builds to complex industrial safety retrofits, our licensed technicians bring a level of detail and efficiency that defines the "Black Card" standard of service.
                            </p>
                            <p>
                                We stand firmly behind our workmanship with a comprehensive satisfaction guarantee. It’s not just about keeping the lights on—it’s about powering your lifestyle and business with absolute reliability.
                            </p>
                        </div>
                    </motion.div>

                    {/* Service Detail Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 rounded-3xl p-8 border border-white/10"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Comprehensive Expertise</h3>
                        <ul className="space-y-8">
                            <li className="flex gap-4">
                                <div className="w-1 h-full min-h-[40px] bg-brand-orange rounded-full" />
                                <div>
                                    <h4 className="text-white font-bold text-lg">High-End Residential</h4>
                                    <p className="text-white/60 mt-1">
                                        Bespoke solutions for modern living, including invisible underfloor heating, home automation, and architectural lighting design.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-1 h-full min-h-[40px] bg-brand-orange rounded-full" />
                                <div>
                                    <h4 className="text-white font-bold text-lg">Commercial & Industrial</h4>
                                    <p className="text-white/60 mt-1">
                                        Scalable power infrastructure for office fit-outs, safety switch compliance, and high-speed data cabling networks.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-1 h-full min-h-[40px] bg-brand-orange rounded-full" />
                                <div>
                                    <h4 className="text-white font-bold text-lg">Advanced Climate Control</h4>
                                    <p className="text-white/60 mt-1">
                                        Installation and maintenance of premium split systems and whole-house ducted solutions, maximizing efficiency and comfort year-round.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
