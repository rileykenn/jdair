"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background with Parallax */}
            <motion.div style={{ y }} className="absolute inset-0 w-full h-full z-0">
                <Image
                    src="/media/jd-home-banner.jpeg"
                    alt="JDAir Technician"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/90 via-brand-navy/50 to-brand-navy" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 md:px-6 text-center pt-20 md:pt-0">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    {/* Trust Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mb-6 px-4 py-1.5 rounded-full glass-panel flex items-center gap-2 text-xs md:text-sm font-medium text-brand-orange border-brand-orange/20"
                    >
                        <Star className="w-3 h-3 md:w-4 md:h-4 fill-brand-orange" />
                        <span>18+ Years of Excellence</span>
                    </motion.div>

                    <h1 className="max-w-4xl mx-auto mb-6 leading-tight text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                        Precision Electrical &
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-white pb-2">
                            Air Conditioning
                        </span>
                    </h1>

                    <p className="text-base md:text-xl text-white/70 max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed px-4">
                        Delivering high-performance infrastructure solutions across Shoalhaven, Illawarra, and the Southern Highlands.
                    </p>

                    <div className="flex flex-col w-full sm:w-auto sm:flex-row items-center gap-4 px-4 sm:px-0">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto group px-8 py-4 bg-brand-orange text-white font-bold rounded-full shadow-[0_0_30px_-10px_rgba(255,95,31,0.6)] hover:shadow-[0_0_40px_-10px_rgba(255,95,31,0.8)] transition-all flex items-center justify-center gap-2"
                        >
                            Explore Services
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-colors"
                        >
                            Contact Support
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest text-white/40">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-brand-orange to-transparent" />
            </motion.div>
        </section>
    );
}
