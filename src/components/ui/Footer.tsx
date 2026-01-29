import { cvData } from "@/data/cv";
import { GlowStrip } from "@/components/ui/GlowStrip";

export const Footer = () => {
    return (
        <footer className="relative bg-black pt-20 pb-10 overflow-hidden">
            <div className="absolute top-0 w-full">
                <GlowStrip items={cvData.skills} direction="right" className="opacity-50" />
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4">Rida Kanwal</h3>
                    <p className="text-gray-400 max-w-sm">
                        Executive Data Entry Operator & Financial Consultant. Designed for high-volume data processing and analytical precision.
                    </p>
                </div>

                <div className="flex flex-col gap-2 md:items-end">
                    <p className="text-gray-500 text-sm uppercase tracking-wider">Contact</p>
                    <a href={`mailto:${cvData.profile.contact.email}`} className="text-white hover:text-accent-glow transition-colors">
                        {cvData.profile.contact.email}
                    </a>
                    <a href={`tel:${cvData.profile.contact.phone}`} className="text-white hover:text-accent-glow transition-colors">
                        {cvData.profile.contact.phone}
                    </a>
                    <p className="text-gray-400 text-sm text-right">{cvData.profile.contact.address}</p>
                </div>
            </div>

            <div className="mt-20 pt-8 border-t border-white/10 text-center text-xs text-gray-600">
                &copy; {new Date().getFullYear()} Rida Kanwal. All rights reserved.
            </div>
        </footer>
    )
}
