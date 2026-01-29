'use client';

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { cvData } from "@/data/cv";
import { Mail, Phone, MapPin, Copy } from "lucide-react";
import { useState } from "react";

export const Contact = () => {
    const [copied, setCopied] = useState<string | null>(null);

    const handleCopy = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <SectionShell id="contact" title="Get in Touch">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <p className="text-xl text-gray-300 leading-relaxed">
                        I am currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="space-y-4">
                        <GlassCard className="p-4 flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-full bg-accent-glow/20 text-accent-glow">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium">Email</p>
                                    <p className="text-sm md:text-base text-white">{cvData.profile.contact.email}</p>
                                </div>
                            </div>
                            <Button variant="secondary" className="p-2 h-auto" onClick={() => handleCopy(cvData.profile.contact.email, 'email')}>
                                {copied === 'email' ? <span className="text-green-400 text-xs">Copied!</span> : <Copy className="w-4 h-4" />}
                            </Button>
                        </GlassCard>

                        <GlassCard className="p-4 flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-full bg-accent-pop/20 text-accent-pop">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium">Phone</p>
                                    <p className="text-sm md:text-base text-white">{cvData.profile.contact.phone}</p>
                                </div>
                            </div>
                            <Button variant="secondary" className="p-2 h-auto" onClick={() => handleCopy(cvData.profile.contact.phone, 'phone')}>
                                {copied === 'phone' ? <span className="text-green-400 text-xs">Copied!</span> : <Copy className="w-4 h-4" />}
                            </Button>
                        </GlassCard>

                        <GlassCard className="p-4 flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-full bg-white/10 text-white">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium">Address</p>
                                    <p className="text-sm md:text-base text-white">{cvData.profile.contact.address}</p>
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </div>

                <GlassCard className="p-8">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Name</label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-accent-glow focus:outline-none transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Email</label>
                                <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-accent-glow focus:outline-none transition-colors" placeholder="john@example.com" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Subject</label>
                            <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-accent-glow focus:outline-none transition-colors" placeholder="Regarding opportunity..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Message</label>
                            <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-accent-glow focus:outline-none transition-colors resize-none" placeholder="Hello..." />
                        </div>
                        <Button variant="primary" className="w-full py-4 bg-accent-glow hover:bg-black-600 border-none">
                            Send Message
                        </Button>
                    </form>
                </GlassCard>
            </div>
        </SectionShell>
    );
};
