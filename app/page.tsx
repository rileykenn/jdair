import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TrustSignals from "@/components/TrustSignals";
import Footer from "@/components/Footer";
import AboutContent from "@/components/AboutContent";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";

export default function Home() {
    return (
        <main className="min-h-screen bg-brand-navy selection:bg-brand-orange selection:text-white">
            <Navbar />
            <Hero />
            <TrustSignals />

            <AboutContent />
            <Services />
            <Testimonials />

            <ContactForm />

            <Footer />
        </main>
    );
}
