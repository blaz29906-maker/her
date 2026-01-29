import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'glass';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-medium transition-all duration-300 rounded-lg group",
                    variant === 'primary' && "bg-white text-black hover:bg-gray-200",
                    variant === 'secondary' && "bg-transparent border border-white/20 text-white hover:bg-white/10",
                    variant === 'glass' && "bg-glass-100 border border-glass-200 backdrop-blur-sm text-white hover:bg-glass-200 hover:border-glass-300",
                    className
                )}
                {...props}
            >
                <span className="relative z-10 flex items-center gap-2">{props.children}</span>
                {variant === 'primary' && (
                    <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 group-hover:opacity-100 animate-shimmer" />
                )}
            </button>
        );
    }
);
Button.displayName = "Button";
