"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ServiceCard from "./ui/ServiceCard";

const services = [
    {
        category: "High-End Residential",
        items: [
            {
                title: "New Builds & Architecture",
                description: "Seamless electrical integration for luxury homes, from foundation to finish.",
                image: "/media/new-builds.webp",
            },
            {
                title: "Underfloor Heating",
                description: "Invisible, efficient comfort solutions for bathrooms and living spaces.",
                image: "/media/underfloor-heating.webp",
            },
            {
                title: "Home Theatre & Automation",
                description: "Cinema-grade audiovisuals and smart home control systems.",
                image: "/media/home-theatre.webp",
            },
            {
                title: "Smart Lighting & Garden",
                description: "Architectural lighting design to enhance outdoor landscapes and security.",
                image: "/media/garden-lighting.webp",
            },
        ],
    },
    {
        category: "Modern Renovations",
        items: [
            {
                title: "Rewiring & Upgrades",
                description: "Modernizing vintage switchboards and cabling for safety and capacity.",
                image: "/media/renovations.webp",
            },
            {
                title: "LED Lighting Solutions",
                description: "Energy-efficient, aesthetic lighting upgrades for contemporary interiors.",
                image: "/media/led.webp",
            },
        ],
    },
    {
        category: "Commercial & Industrial",
        items: [
            {
                title: "Data & Networking",
                description: "High-speed structured cabling and server room fit-outs for business.",
                image: "/media/data.webp",
            },
            {
                title: "Testing & Tagging",
                description: "Comprehensive safety compliance and asset maintenance services.",
                image: "/media/test-tag.webp",
            },
        ],
    },
    {
        category: "Specialist Cooling",
        items: [
            {
                title: "Air Conditioning",
                description: "Premium split system and ducted climate control solutions.",
                image: "/media/air-conditioning.webp",
            },
        ],
    },
];

export default function Services() {
    // Independent state for mobile toggles. 
    // Default open first category? Or all closed? Let's keep all closed or just 1st open.
    // Actually, "compact" suggests closed.
    const [openCategory, setOpenCategory] = useState<string | null>("High-End Residential");

    const toggleCategory = (category: string) => {
        setOpenCategory(openCategory === category ? null : category);
    };

    return (
        <section id="services" className="py-24 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-brand-orange font-bold text-sm tracking-widest uppercase mb-3">
                        Our Expertise
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/60">
                        Engineered for Excellence
                    </h3>
                </motion.div>

                <div className="space-y-6 md:space-y-24">
                    {services.map((section, idx) => (
                        <div key={section.category} className="bg-white/5 md:bg-transparent rounded-2xl md:rounded-none overflow-hidden transition-all">
                            {/* Mobile Header (Clickable) */}
                            <motion.button
                                onClick={() => toggleCategory(section.category)}
                                className="w-full flex md:hidden items-center justify-between p-6 text-left"
                                initial={false}
                            >
                                <span className="text-xl font-bold text-white">{section.category}</span>
                                <div className={`transition-transform duration-300 ${openCategory === section.category ? 'rotate-180' : ''}`}>
                                    <svg className="w-6 h-6 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </motion.button>

                            {/* Desktop Header (Static) */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="hidden md:flex items-center gap-4 mb-8"
                            >
                                <div className="w-12 h-[1px] bg-brand-orange" />
                                <h4 className="text-2xl font-bold text-white">{section.category}</h4>
                            </motion.div>

                            {/* Content Grid */}
                            <div className={`${openCategory === section.category ? 'block' : 'hidden'} md:block p-6 pt-0 md:p-0`}>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {section.items.map((item, itemIdx) => (
                                        <motion.div
                                            key={item.title}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: itemIdx * 0.1 }}
                                            className="w-full"
                                        >
                                            <ServiceCard
                                                title={item.title}
                                                description={item.description}
                                                image={item.image}
                                                category={idx === 3 ? "Climate Control" : undefined}
                                            />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
