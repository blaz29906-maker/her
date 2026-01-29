import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionShellProps {
    id?: string;
    className?: string;
    children: ReactNode;
    title?: string;
}

export const SectionShell = ({ id, className, children, title }: SectionShellProps) => {
    return (
        <section id={id} className={cn("relative py-20 px-6 sm:px-12 max-w-7xl mx-auto", className)}>
            {title && (
                <div className="flex items-center gap-4 mb-12">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-glass-300 to-transparent" />
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        {title}
                    </h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-glass-300 to-transparent" />
                </div>
            )}
            {children}
        </section>
    );
};
