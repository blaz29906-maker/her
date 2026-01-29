'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Button } from "@/components/ui/Button";
import { cvData } from "@/data/cv";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { GlowStrip } from "@/components/ui/GlowStrip";

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-background" />
});

export const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
            <Suspense fallback={null}>
                <HeroScene />
            </Suspense>

            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20 z-10 pointer-events-none" />

            <div className="container relative z-20 mx-auto px-6 pt-20">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-accent-glow font-medium tracking-wider uppercase mb-4">
                            {cvData.profile.title}
                        </h2>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
                            {cvData.profile.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed mb-8 backdrop-blur-sm">
                            {cvData.profile.overview}
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex flex-wrap gap-4 mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Button variant="primary" onClick={() => {
                            const link = document.createElement('a');
                            link.href = '/Rida-Kanwal-CV.pdf';
                            link.download = 'Rida-Kanwal-CV.pdf';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}>
                            Download CV (PDF) <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                        <Button variant="glass" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                            Contact Me
                        </Button>
                    </motion.div>

                    <motion.div
                        className="flex flex-col md:flex-row gap-6 text-sm text-gray-400 border-t border-white/10 pt-6 backdrop-blur-md bg-black/30 w-fit pr-8 rounded-tr-2xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-accent-glow" />
                            {cvData.profile.contact.phone}
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-accent-glow" />
                            {cvData.profile.contact.email}
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-accent-glow" />
                            {cvData.profile.contact.address}
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-0 w-full z-20">
                <GlowStrip items={cvData.skills} />
            </div>
        </section>
    );
};
