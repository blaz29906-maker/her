'use client';

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { cvData } from "@/data/cv";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export const Education = () => {
    return (
        <SectionShell id="education" title="Education">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cvData.education.map((edu, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.2 }}
                        viewport={{ once: true }}
                    >
                        <GlassCard className="p-8 h-full flex flex-col justify-center" hoverEffect>
                            <div className="bg-white/5 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                                <GraduationCap className="text-accent-pop" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                            <p className="text-gray-400 mb-4">{edu.institution}</p>
                            <div className="mt-auto pt-4 border-t border-white/5 text-sm text-gray-500">
                                {edu.period}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </SectionShell>
    );
};
