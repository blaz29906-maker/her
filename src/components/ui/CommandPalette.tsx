'use client';

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const router = useRouter();

    useEffect(() => {
        const uniqueHandler = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            }
        };
        document.addEventListener("keydown", uniqueHandler);
        return () => document.removeEventListener("keydown", uniqueHandler);
    }, []);

    const routes = [
        { name: "Home", href: "/" },
        { name: "Experience", href: "/#experience" },
        { name: "Education", href: "/#education" },
        { name: "Skills", href: "/#skills" },
        { name: "Contact", href: "/#contact" },
        { name: "Resume (Print)", href: "/resume" },
    ];

    const filtered = routes.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));

    const handleSelect = (href: string) => {
        router.push(href);
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-glass-200 bg-[#0a0a0a] shadow-2xl ring-1 ring-white/10"
                    >
                        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
                            <Search className="w-5 h-5 text-gray-500" />
                            <input
                                autoFocus
                                className="flex-1 bg-transparent text-white outline-none placeholder:text-gray-500 font-medium"
                                placeholder="Type a command or search..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <div className="text-xs text-gray-500 font-mono border border-white/10 px-1.5 py-0.5 rounded">ESC</div>
                        </div>

                        <div className="max-h-[300px] overflow-y-auto p-2">
                            {filtered.length === 0 ? (
                                <div className="p-4 text-center text-sm text-gray-500">No results found.</div>
                            ) : (
                                filtered.map((route) => (
                                    <button
                                        key={route.href}
                                        onClick={() => handleSelect(route.href)}
                                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors group text-left"
                                    >
                                        <span>{route.name}</span>
                                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-accent-glow" />
                                    </button>
                                ))
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
