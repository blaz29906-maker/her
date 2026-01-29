'use client';

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { cvData } from "@/data/cv";
import { motion } from "framer-motion";

export const Skills = () => {
    return (
        <SectionShell id="skills" title="Skillset & Impact">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Tech Skills */}
                <div className="md:col-span-2">
                    <p className="text-sm text-gray-500 uppercase tracking-widest mb-6 font-medium">Technical & Professional</p>
                    <div className="flex flex-wrap gap-3">
                        {cvData.skills.map((skill, idx) => (
                            <motion.div
                                key={skill}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <GlassCard className="px-5 py-2.5 rounded-full text-sm font-medium text-gray-200 bg-white/5 hover:bg-white/10 hover:text-white cursor-default transition-colors border-white/5">
                                    {skill}
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Impact / Soft Skills */}
                <div>
                    <p className="text-sm text-gray-500 uppercase tracking-widest mb-6 font-medium">Core Strengths</p>
                    <div className="space-y-4">
                        {cvData.impact.map((impact, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-white/5 to-transparent border-l-2 border-accent-glow"
                            >
                                <span className="text-sm text-gray-300">{impact}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionShell>
    );
};
