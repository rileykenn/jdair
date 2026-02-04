"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState } from "react";

const reviews = [
    {
        name: "Customer",
        title: "Great price and super quick",
        text: "Will use again! Great price and super quick. The air-con definitely feels like it's running alot better after a service.",
        rating: 5,
    },
    {
        name: "Customer",
        title: "Absolutely amazing service!",
        text: "Absolutely amazing service! They fitted us in last Minute, the team were so efficient and friendly. The house was left spotless and they even took our old stove away. Incredible value for money! We will be using them for all our electrical needs!",
        rating: 5,
    },
    {
        name: "Mick & Wife",
        title: "Couldn’t have been happier",
        text: "My husband and I couldn’t have been happier with the Electrical work we had done from Josh. From start to finish him and his boys did such a professional job. Mick and I would not hesitate to recommend JD Air to anyone.",
        rating: 5,
    },
    {
        name: "Customer",
        title: "Always on time",
        text: "JD Air was always on time and did exactly as promised. Fast efficient service. Communication was great. Loved the online quotes and invoices and the GPS updates. Cleaned up after they finished, even vacuumed!! Excellent service.",
        rating: 5,
    },
    {
        name: "Post Office Owner",
        title: "Great work",
        text: "Thank you to Josh and the team for the great work in installing air conditioning into the post office. It was important that I could open the shop without mess being left and they did what they promised. It works amazingly.",
        rating: 5,
    },
    {
        name: "Customer",
        title: "Delighted with the installation",
        text: "Delighted with the air conditioning installation completed by JD Air. Very professional from start to finish, neat installation, site left spotless and units are whisper-quiet and so efficient. Would have no hesitation recommending them.",
        rating: 5,
    },
];

export default function Testimonials() {
    const [showAll, setShowAll] = useState(false);
    const visibleReviews = showAll ? reviews : reviews.slice(0, 3);

    return (
        <section className="py-24 bg-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h2 className="text-brand-orange font-bold text-sm tracking-widest uppercase mb-3">
                    Client Success
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-white">
                    Trusted by Locals
                </h3>
            </div>

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleReviews.map((review, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-brand-navy border border-white/10 p-8 rounded-3xl relative hover:border-brand-orange/30 transition-colors"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-brand-orange text-brand-orange" />
                                ))}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3 line-clamp-1">{review.title}</h4>
                            <p className="text-white/60 text-sm leading-relaxed mb-6 h-32 overflow-y-auto custom-scrollbar">
                                "{review.text}"
                            </p>
                            <div className="flex items-center gap-3 mt-auto">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-brand-orange">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-white font-semibold text-sm">{review.name}</p>
                                    <p className="text-white/40 text-xs">Verified Client</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="px-8 py-3 bg-white/5 border border-white/10 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
                    >
                        {showAll ? "Show Less" : "Read More Reviews"}
                    </button>
                </div>
            </div>
        </section>
    );
}
