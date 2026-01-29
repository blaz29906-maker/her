import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export const GlassCard = ({ children, className, hoverEffect = false }: GlassCardProps) => {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-xl border border-glass-200 bg-glass-100 backdrop-blur-md",
                "shadow-[0_4px_30px_rgba(0,0,0,0.1)]",
                hoverEffect && "transition-all duration-300 hover:border-glass-300 hover:bg-glass-200 hover:shadow-lg hover:-translate-y-1",
                className
            )}
        >
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <div className="relative z-10">{children}</div>
        </div>
    );
};
