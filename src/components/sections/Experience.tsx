'use client';

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { cvData } from "@/data/cv";
import { motion } from "framer-motion";

export const Experience = () => {
    return (
        <SectionShell id="experience" title="Professional Experience">
            <div className="relative border-l border-white/10 ml-4 md:ml-10 space-y-12">
                {cvData.experience.map((role, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="relative pl-8 md:pl-12 group"
                    >
                        {/* Timeline Dot */}
                        <div className="absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full bg-accent-glow shadow-[0_0_10px_rgba(59,130,246,0.5)] group-hover:scale-150 transition-transform" />

                        <GlassCard className="p-6 md:p-8" hoverEffect>
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold text-white">{role.title}</h3>
                                    <p className="text-accent-glow font-medium">{role.company}</p>
                                </div>
                                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 whitespace-nowrap w-fit">
                                    {role.period}
                                </div>
                            </div>

                            <ul className="space-y-2">
                                {role.description.map((desc, i) => (
                                    <li key={i} className="text-gray-300 leading-relaxed text-sm md:text-base">
                                        {desc}
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </SectionShell>
    );
};
