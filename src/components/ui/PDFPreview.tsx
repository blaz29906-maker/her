'use client';

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface PDFPreviewProps {
    isOpen: boolean;
    onClose: () => void;
}

export const PDFPreview = ({ isOpen, onClose }: PDFPreviewProps) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full max-w-5xl h-[85vh] bg-[#1a1a1a] rounded-2xl shadow-2xl overflow-hidden border border-white/10"
                    >
                        <div className="absolute top-0 left-0 right-0 h-12 bg-black/50 border-b border-white/10 flex items-center justify-between px-4 z-10">
                            <span className="text-sm font-medium text-gray-300">Preview: Rida-Kanwal-CV.pdf</span>
                            <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>

                        <iframe
                            src="/Rida-Kanwal-CV.pdf"
                            className="w-full h-full pt-12"
                            title="CV Preview"
                        />
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
