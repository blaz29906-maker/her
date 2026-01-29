'use client';

import { Button } from "@/components/ui/Button";
import { SectionShell } from "@/components/ui/SectionShell";
import { cvData } from "@/data/cv";
import { Download, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
    return (
        <main className="min-h-screen bg-white text-black pt-24 pb-20">
            <div className="max-w-4xl mx-auto px-6 md:px-12 bg-white print:p-0 print:max-w-none">

                {/* Print / Nav Header */}
                <div className="mb-12 flex justify-between items-center print:hidden">
                    <Link href="/">
                        <Button variant="secondary" className="text-black border-black/10 hover:bg-black/5">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Site
                        </Button>
                    </Link>
                    <Button variant="primary" className="bg-black text-white hover:bg-gray-800" onClick={() => window.print()}>
                        <Download className="w-4 h-4 mr-2" /> Print PDF
                    </Button>
                </div>

                {/* Header */}
                <header className="border-b-2 border-black pb-8 mb-8">
                    <h1 className="text-5xl font-bold uppercase tracking-tight mb-4">{cvData.profile.name}</h1>
                    <p className="text-xl font-medium text-gray-700 mb-6">{cvData.profile.title}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span>{cvData.profile.contact.phone}</span>
                        <span className="select-none">•</span>
                        <span>{cvData.profile.contact.email}</span>
                        <span className="select-none">•</span>
                        <span>{cvData.profile.contact.address}</span>
                    </div>
                </header>

                {/* Overview */}
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-4">Professional Overview</h2>
                    <p className="text-gray-800 leading-relaxed">
                        {cvData.profile.overview}
                    </p>
                </section>

                {/* Experience */}
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-6">Work Experience</h2>
                    <div className="space-y-8">
                        {cvData.experience.map((role, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="font-bold text-lg">{role.title}</h3>
                                    <span className="text-sm font-medium text-gray-600">{role.period}</span>
                                </div>
                                <p className="text-gray-700 font-medium mb-2">{role.company}</p>
                                <ul className="list-disc pl-5 space-y-1 text-gray-800">
                                    {role.description.map((desc, i) => (
                                        <li key={i}>{desc}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-6">Education</h2>
                    <div className="space-y-4">
                        {cvData.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="font-bold">{edu.degree}</h3>
                                    <p className="text-gray-700">{edu.institution}</p>
                                </div>
                                <span className="text-sm text-gray-600">{edu.period}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Skills */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-6">Skills & Competencies</h2>
                    <div className="flex flex-wrap gap-2">
                        {cvData.skills.map((skill) => (
                            <span key={skill} className="px-3 py-1 bg-gray-100 rounded text-sm text-gray-800 font-medium">
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}
