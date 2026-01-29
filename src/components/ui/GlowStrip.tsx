'use client';

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlowStripProps {
    items: string[];
    direction?: 'left' | 'right';
    className?: string;
}

export const GlowStrip = ({ items, direction = 'left', className }: GlowStripProps) => {
    return (
        <div className={cn("relative w-full overflow-hidden bg-background/50 border-y border-glass-200 py-3", className)}>
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-background to-transparent w-20" />
            <div className="absolute inset-0 z-10 pointer-events-none left-auto right-0 bg-gradient-to-l from-background to-transparent w-20" />

            <div className="flex overflow-hidden group">
                <motion.div
                    className="flex flex-nowrap min-w-full gap-8 pr-8"
                    animate={{ x: direction === 'left' ? "-100%" : "100%" }}
                    transition={{
                        ease: "linear",
                        duration: 40,
                        repeat: Infinity,
                    }}
                >
                    {[...items, ...items, ...items, ...items].map((item, idx) => (
                        <span key={idx} className="text-sm uppercase tracking-widest text-foreground/70 font-medium whitespace-nowrap glow-text-sm">
                            {item}
                        </span>
                    ))}
                </motion.div>

                <motion.div
                    className="flex flex-nowrap min-w-full gap-8 pr-8 absolute top-3 left-full"
                    animate={{ x: direction === 'left' ? "-100%" : "100%" }}
                    initial={{ x: 0 }}
                    transition={{
                        ease: "linear",
                        duration: 40,
                        repeat: Infinity,
                    }}
                    aria-hidden="true"
                >
                    {[...items, ...items, ...items, ...items].map((item, idx) => (
                        <span key={idx} className="text-sm uppercase tracking-widest text-foreground/70 font-medium whitespace-nowrap glow-text-sm">
                            {item}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};
