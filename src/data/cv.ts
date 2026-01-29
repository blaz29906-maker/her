export interface CVProfile {
    name: string;
    title: string;
    contact: {
        phone: string;
        email: string;
        address: string;
    };
    overview: string;
}

export interface CVExperience {
    title: string;
    company: string;
    period: string;
    description: string[];
}

export interface CVEducation {
    degree: string;
    institution: string;
    period: string;
}

export const cvData = {
    profile: {
        name: "Rida Kanwal",
        title: "Senior Supervisor, Data Entry Operator",
        contact: {
            phone: "+92 309 8156505",
            email: "ridakanwalone8@gmail.com",
            address: "Dost Street, Street #4, Samundari Road, Faisalabad, Pakistan",
        },
        overview: `I possess a varied background in education, customer service, finance, and data management. Currently, I serve as a Senior Supervisor Data Entry Operator at Interloop Private Limited, where I focus on precise data processing through meticulous attention to detail. Holding a Master’s degree in Statistics, I apply a data-driven methodology to problem-solving while contributing to the achievement of team objectives.`
    },
    experience: [
        {
            title: "Senior Financial Consultant",
            company: "Adamjee Life",
            period: "2020–2023",
            description: [
                "Delivered organized financial guidance to effectively assist customers and supported clients in their financial planning to foster satisfaction and loyalty."
            ]
        },
        {
            title: "Customer Relations Specialist (CRS)",
            company: "One Solution",
            period: "2023–2024",
            description: [
                "Exhibited exceptional organizational skills and attention to detail while managing data sheets. Played a vital role in ensuring accurate records for seamless operations."
            ]
        },
        {
            title: "Sr Supervisor Data Entry Operator",
            company: "Interloop Private Limited",
            period: "2024–Present",
            description: [
                "Delivered accurate and high-volume data processing along with effective record management, while generating export-compliant packaging labels. This was accomplished through a blend of analytical precision and visual clarity, ensuring reliable performance and operational support."
            ]
        }
    ],
    education: [
        {
            degree: "Master of Science in Statistics",
            institution: "GC University Faisalabad",
            period: "2017–2019"
        },
        {
            degree: "Bachelor of Science in Mathematics, Statistics, and Economics",
            institution: "GC University Faisalabad",
            period: "2016–2017"
        }
    ],
    skills: [
        "Generative AI",
        "Microsoft Office",
        "Search Engine Optimization (SEO)",
        "Digital and Content Marketing",
        "Project Management",
        "Fundamentals of Blockchain",
        "Graphic Design",
        "Critical Thinking",
        "AI Reverse Engineering",
        "Prompt Engineering"
    ],
    impact: [
        "Meticulous attention to detail",
        "Data-driven methodology",
        "Accurate records",
        "High-volume processing",
        "Operational support"
    ]
};
