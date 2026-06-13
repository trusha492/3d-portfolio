import css from '../assets/icons/css.svg'
import git from '../assets/icons/git.svg'
import github from '../assets/icons/github.svg'
import html from '../assets/icons/html.svg'
import javascript from '../assets/icons/javascript.svg'
import nodejs from '../assets/icons/nodejs.svg'
import react from '../assets/icons/react.svg'
import redux from '../assets/icons/redux.svg'
import tailwindcss from '../assets/icons/tailwindcss.svg'
import typescript from '../assets/icons/typescript.svg'
import linkedin from '../assets/icons/linkedin.svg'
import twitter from '../assets/icons/twitter.svg'
import car from '../assets/icons/car.svg'
import estate from '../assets/icons/estate.svg'
import pricewise from '../assets/icons/pricewise.svg'
import snapgram from '../assets/icons/snapgram.svg'
import threads from '../assets/icons/threads.svg'
import contact from '../assets/icons/contact.svg'
import techplement from '../assets/images/techplement.jpg'
import sanyu from '../assets/images/sanyu.jpg'
import powercon from '../assets/images/powercon.png'

export {
    css, git, github, html, javascript, nodejs, react, redux,
    tailwindcss, typescript, linkedin, twitter, car, estate,
    pricewise, snapgram, threads, contact, techplement, sanyu, powercon
};

export const skills = [
    { imageUrl: css, name: "CSS", type: "Frontend" },
    { imageUrl: git, name: "Git", type: "Version Control" },
    { imageUrl: github, name: "GitHub", type: "Version Control" },
    { imageUrl: html, name: "HTML", type: "Frontend" },
    { imageUrl: javascript, name: "JavaScript", type: "Frontend" },
    { imageUrl: nodejs, name: "Node.js", type: "Backend" },
    { imageUrl: react, name: "React", type: "Frontend" },
    { imageUrl: redux, name: "Redux", type: "State Management" },
    { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
    { imageUrl: typescript, name: "TypeScript", type: "Frontend" }
];

export const experiences = [
    {
        title: "React.js Developer",
        company_name: "Techplement",
        icon: techplement, // Kept as icon to match standard VerticalTimeline properties
        iconBg: "#accbe1",
        date: "1st September 2024 - 30th September 2024",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "React.js Developer",
        company_name: "Sanyu Infotech pvt.ltd",
        icon: sanyu,
        iconBg: "#fbc3bc",
        date: "25th Feb 2025 - 25th August 2025",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
        ],
    },
    {
        title: "AI Engineer",
        company_name: "Powercon Electro System",
        icon: powercon,
        iconBg: "#b7e4c7",
        date: "23rd October 2025 - 03 March 2026",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
        ]
    }
];

export const socialLinks = [
    { name: 'Contact', iconUrl: contact, link: '/contact' },
    { name: 'GitHub', iconUrl: github, link: 'https://github.com/trusha492' },
    { name: 'LinkedIn', iconUrl: linkedin, link: 'https://linkedin.com' } // Added protocol
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'AI based Gym Trainer',
        description: 'An intelligent fitness platform that uses computer vision to track user workouts, analyze posture in real-time, and provide instant audio-visual feedback to correct exercise form and prevent injuries',
        techStack: ["React", "Python", "AI", "Fast API", "MySQL"],
        sourceCode: 'https://github.com/trusha492/ai-gym-trainer.git',
        link: 'ai-gym-trainer-ecru.vercel.app'
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'AI based Code Review System',
        description: 'An automated development tool that integrates with repository pipelines to scan source code for syntax errors, security vulnerabilities, and code style deviations while suggesting optimal refactoring solutions',
        techStack: ["React", "Python", "Fast API", "MySQL", "NLP", "CodeLlama"],
        sourceCode: 'https://github.com/trusha492/AI_Code_Review_System.git',
        link: 'ai-code-review-system-iota.vercel.app'
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Human Stress Detection',
        description: 'A machine learning system that analyzes physiological data, facial expressions, or voice modulation to accurately measure human psychological strain and provide timely relaxation insights',
        techStack: ["Python", "OpenCV"],
        sourceCode: 'https://github.com/trusha492/Stress_Detection.git',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Coffee Website',
        description: 'A responsive, visually elegant e-commerce landing page featuring an interactive menu, online bean ordering integration, and local cafe shop location routing for seamless user browsing',
        techStack: ["HTML", "CSS", "JavaScript"],
        sourceCode: 'https://github.com/trusha492/Coffee-Website.git',
        link: 'https://coffee-website-iota-lilac.vercel.app/',
    }
];