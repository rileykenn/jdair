"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { MouseEvent } from "react";

interface ServiceCardProps {
    title: string;
    description: string;
    image: string;
    category?: string;
}

export default function ServiceCard({ title, description, image, category }: ServiceCardProps) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
    const style = { maskImage, WebkitMaskImage: maskImage };

    return (
        <div
            onMouseMove={onMouseMove}
            className="group relative h-96 w-full rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover opacity-50 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-transparent" />
            </div>

            {/* Hover Reveal Effect */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 z-10"
                style={style}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 to-transparent opacity-50" />
            </motion.div>

            {/* Content */}
            <div className="absolute inset-x-0 bottom-0 p-6 z-20">
                {category && (
                    <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-brand-orange uppercase bg-brand-orange/10 rounded-full border border-brand-orange/20">
                        {category}
                    </span>
                )}
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">
                            {title}
                        </h3>
                        <p className="text-white/70 text-sm line-clamp-3 group-hover:text-white transition-colors">
                            {description}
                        </p>
                    </div>
                    <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-5 h-5" />
                    </div>
                </div>
            </div>
        </div>
    );
}
