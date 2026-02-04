import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-brand-navy pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="inline-block mb-6 relative w-40 h-16">
                            <Image
                                src="/media/JD-Air-logo-big.png"
                                alt="JDAir Logo"
                                width={160}
                                height={60}
                                className="object-contain object-left w-auto h-16"
                            />
                        </Link>
                        <p className="text-white/60 max-w-sm leading-relaxed">
                            Illawarra & Shoalhaven's premium electrical and air conditioning experts. Delivering high-quality infrastructure solutions for homes and businesses since 2008.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="space-y-4 text-white/60">
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-brand-orange mt-0.5" />
                                <span>(02) 4400 0000</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-brand-orange mt-0.5" />
                                <span>admin@jdair.com.au</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-brand-orange mt-0.5" />
                                <span>Shoalhaven, Illawarra & Southern Highlands</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Services</h4>
                        <ul className="space-y-2 text-white/60">
                            <li><Link href="#" className="hover:text-brand-orange transition-colors">Residential Electrical</Link></li>
                            <li><Link href="#" className="hover:text-brand-orange transition-colors">Air Conditioning</Link></li>
                            <li><Link href="#" className="hover:text-brand-orange transition-colors">Commercial Fit-outs</Link></li>
                            <li><Link href="#" className="hover:text-brand-orange transition-colors">Smart Home Automation</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-white/40 text-sm text-center md:text-left">
                        <p>&copy; {new Date().getFullYear()} JDAir Electrical & Air Conditioning.</p>
                        <p>
                            Designed by{" "}
                            <Link
                                href="https://rileytechstudio.com.au"
                                target="_blank"
                                className="hover:text-brand-orange transition-colors"
                            >
                                Riley Tech Studio
                            </Link>
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-brand-orange hover:text-white transition-all">
                            <Facebook className="w-5 h-5" />
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-brand-orange hover:text-white transition-all">
                            <Instagram className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
