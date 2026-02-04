
import { FaPython, FaReact, FaGitAlt } from 'react-icons/fa';
import { SiFastapi, SiPytorch, SiPandas, SiNumpy, SiMongodb, SiFirebase, SiStreamlit, SiLangchain, SiDjango } from 'react-icons/si';

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";

export const HERO_CONTENT = "Highly motivated AI engineer deeply passionate about artificial intelligence. Recognized for a strong work ethic and quick adaptability, excelling at mastering new technologies and keeping up with the latest developments. Eager to gain hands-on experience and actively seeking opportunities to contribute to cutting-edge projects.";

export const ABOUT_TEXT = "I am a Bachelor's in Computer Science student at COMSATS University Islamabad with a CGPA of 3.43 (2022-26). My Final Year Project, 'Maestro', is an AI-powered mental health platform bridging self-care and professional support through a reactive Flutter app and intelligent Python backend.";

export const SKILLS = [
    { name: "Python", icon: FaPython, color: "text-blue-500" },
    { name: "FastAPI", icon: SiFastapi, color: "text-teal-500" },
    { name: "Streamlit", icon: SiStreamlit, color: "text-red-500" },
    { name: "PyTorch", icon: SiPytorch, color: "text-orange-500" },
    { name: "NumPy", icon: SiNumpy, color: "text-blue-400" },
    { name: "Pandas", icon: SiPandas, color: "text-purple-600" },
    { name: "LangChain", icon: SiLangchain, color: "text-green-600" },
    { name: "RAG", icon: FaReact, color: "text-blue-400" }, // Using generic atom for RAG
    { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
    { name: "Git", icon: FaGitAlt, color: "text-red-600" },
    { name: "Django", icon: SiDjango, color: "text-green-800" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
];

export const EXPERIENCE = [
    {
        year: "June 2025 - August 2025",
        role: "AI/ML Intern",
        company: "AppsGenni Technologies",
        description: [
            "Python fundamentals through practical application in backend development and data processing tasks.",
            "Executed Stock Portfolio Management project using FastAPI, MongoDB, and y-finance.",
            "Performed fine-tuning on Llama 3.2 for Chat Summarization tasks.",
        ],
        technologies: ["FastAPI", "MongoDB", "Llama 3.2", "Python"],
    },
];

export const PROJECTS = [
    {
        title: "Oncology RAG Chatbot",
        image: project1,
        description: "Medical RAG QA App using Meditron7B LLM, Q-Drant Vector Database, and Pub-Med-BERT Embedding Model.",
        technologies: ["Meditron7B", "Q-Drant", "Pub-Med-BERT"],
    },
    {
        title: "Emotion Detection using CNN",
        image: project2,
        description: "Emotion detection model using a CNN analyzes visual data, such as facial expressions, to classify emotions like happiness or anger.",
        technologies: ["CNN", "Deep Learning", "Computer Vision"],
    },
    {
        title: "Bing Scraper",
        image: project3,
        description: "Automates the process of logging into Microsoft Copilot, sending queries, and scraping the responses for further analysis. The responses are saved in both JSON and SQLite.",
        technologies: ["Automation", "Scraping", "SQLite"],
    },
    {
        title: "Financial News Sentiment Analyzer",
        image: project4,
        description: "Leverages Natural Language Processing (NLP) to classify financial news headlines into positive, negative, or neutral sentiments.",
        technologies: ["NLP", "Sentiment Analysis"],
    },
    {
        title: "Medical Chatbot",
        image: project5,
        description: "A chatbot made by finetuning llama 3.2 that gives concise answers to your medical queries.",
        technologies: ["Llama 3.2", "Fine-tuning"],
    },
];

export const CONTACT = {
    address: "Lahore, Pakistan",
    phoneNo: "+92 321 6533436",
    email: "maliasad615@gmail.com",
};
