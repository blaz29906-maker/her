'use client';

import { Button } from "@/components/ui/Button";
import { cvData } from "@/data/cv";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = '/Rida-Kanwal-CV.pdf';
        link.download = 'Rida-Kanwal-CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const navLinks = [
        { name: 'Overview', href: '#overview' },
        { name: 'Experience', href: '#experience' },
        { name: 'Education', href: '#education' },
        { name: 'Skills', href: '#skills' },
    ];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
            <div className="relative flex items-center justify-between p-2 rounded-full border border-glass-200 bg-black/60 backdrop-blur-xl shadow-2xl">

                {/* Logo / Home */}
                <Link href="/" className="ml-4 font-bold text-lg tracking-tight text-white">
                    RK<span className="text-accent-glow">.</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Button variant="primary" className="rounded-full px-4 py-2 text-xs" onClick={handleDownload}>
                        <Download className="w-3 h-3 mr-2" />
                        Resume
                    </Button>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-white/70 hover:text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full mt-2 p-4 rounded-2xl border border-glass-200 bg-black/90 backdrop-blur-xl shadow-2xl md:hidden flex flex-col gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};
