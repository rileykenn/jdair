"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        { name: "About", href: "#about" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "py-3 bg-brand-navy/80 backdrop-blur-md border-b border-white/10 shadow-lg"
                : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative z-50 flex items-center gap-2">
                    {/* Using text for now, can swap for Image if logo.png is preferred/sized correctly. 
               The prompt said "Use the logo from /media/logo.png" but listing showed "JD-Air-logo-big.png". 
               I'll use text + image integration later or just text for pure CSS clean look if image is tricky sizing.
               Let's try to include the image `JD-Air-logo-big.png` but styled carefully.
           */}
                    <Image
                        src="/media/JD-Air-logo-big.png"
                        alt="JDAir Logo"
                        width={160}
                        height={60}
                        className="object-contain w-auto h-12"
                        priority
                    />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-white/80 hover:text-brand-orange transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-2.5 bg-brand-orange text-white text-sm font-semibold rounded-full shadow-[0_0_20px_-5px_rgba(255,95,31,0.5)] hover:shadow-[0_0_30px_-5px_rgba(255,95,31,0.7)] transition-shadow"
                    >
                        <Phone className="w-4 h-4" />
                        <span>Request Quote</span>
                    </motion.button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden relative z-50 text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed inset-0 bg-brand-navy z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-2xl font-bold text-white hover:text-brand-orange"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="px-8 py-3 bg-brand-orange text-white font-bold rounded-full">
                        Request Quote
                    </button>
                </motion.div>
            )}
        </motion.nav>
    );
}
