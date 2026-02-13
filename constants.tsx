import React from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Smartphone, Database, Terminal, Layout } from 'lucide-react';
import { Project, Education, Achievement, SkillCategory } from './types';

export const PERSONAL_INFO = {
  name: "Saket A. Kulthe",
  role: "Developer | Mobile App & Web Developer",
  location: "Nashik, Maharashtra, India",
  email: "saketkulthe3@gmail.com",
  image: "https://media.licdn.com/dms/image/v2/D5622AQHWsfZGMefz5g/feedshare-shrink_800/B56ZsOVn5uJsAg-/0/1765472114166?e=2147483647&v=beta&t=SMtWdQv-zBpfBrdARw739xhSIxfLBmrPX0SmnUgM-Uw",
  tagline: "Building intelligent apps, scalable systems, and real-world tech solutions.",
  about: "Enthusiastic and adaptable developer with a deep passion for mobile and web technologies. Experienced in building full-stack solutions and high-performance mobile applications. Expert in modern languages like Java, Dart, and Python, with a strong foundation in Cloud, AI, and DSA.",
  github: "https://github.com/Saket1236",
  linkedin: "https://www.linkedin.com/in/saket-ashok-kulthe-224853287/",
};

export const PROJECTS: Project[] = [
  {
    id: "sandfit",
    title: "SandFit",
    description: "A comprehensive fitness application offering personalized workout and diet plans using AI for enhanced user results.",
    tech: ["Java", "XML", "AI Integration"],
    type: "Mobile",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/Saket1236/Saket-s-SandFit",
    videoLink: "https://drive.google.com/file/d/1UZ6fZKeMnv_or2lPUTVKAZ6fYoSKM7-7/preview"
  },
  {
    id: "resumebuilder",
    title: "ResumeBuilder",
    description: "A productivity tool that generates professional, customized resumes in minutes with Flutter's cross-platform capabilities.",
    tech: ["Java", "Flutter"],
    type: "Mobile",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/Saket1236/Saket-s-Resume-Builder",
    videoLink: "https://drive.google.com/file/d/1-kNhP6GKiUEc8I2PH2LwfiFa8TnPEx5e/preview"
  },
  {
    id: "agribot",
    title: "AgriBot",
    description: "AI-powered farming assistant providing real-time weather updates and answering complex agricultural queries.",
    tech: ["Java", "XML", "AI Engine", "OpenWeather API"],
    type: "Mobile",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/Saket1236/AgriBot",
    videoLink: "https://drive.google.com/file/d/1tuSh3TtY6kavv0NwpXYhPTENidUxjvQa/preview"
  },
  {
    id: "culturax",
    title: "CulturaX",
    description: "Tourism app that identifies nearby monuments and hotels, sending proximity notifications for an immersive experience.",
    tech: ["Java", "Flutter", "AI Services"],
    type: "Mobile",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop",
    videoLink: "https://drive.google.com/file/d/1S86HzM1fR5cgtoozu8VbANihWaXmtvq2/preview"
  },
  {
    id: "engineers",
    title: "Engineer's.com",
    description: "Knowledge sharing platform providing engineering notes, curated syllabus, and high-quality educational videos.",
    tech: ["HTML", "CSS"],
    type: "Web",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "gymbros",
    title: "Gymbros Cafe",
    description: "Streamlined cafe management system designed to handle high-volume customer orders efficiently.",
    tech: ["HTML", "CSS", "MySQL"],
    type: "Web",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "evently",
    title: "Evently",
    description: "Full-stack event booking platform with secure user authentication and interactive booking workflows.",
    tech: ["Node.js", "Express", "MongoDB", "HTML"],
    type: "Web",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=800&auto=format&fit=crop",
    link: "https://github.com/Saket1236/Evently"
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "BE – Information Technology",
    institution: "MVP KBTCOE Engineering College, Nashik",
    period: "2023 – 2027",
    status: "Currently Studying"
  },
  {
    degree: "HSC (Class 12th)",
    institution: "H.P.T Arts & R.Y.K Science College",
    period: "2022 – 2023"
  },
  {
    degree: "SSC (Class 10th)",
    institution: "Ravindranath Vidyalaya, Dwarka, Nashik",
    period: "2021"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Smart India Hackathon 2025 National Winner",
    description: "Won the prestigious national hackathon for developing an innovative digital solution.",
    year: "2025",
    link: "https://www.linkedin.com/posts/saket-ashok-kulthe-224853287_sih2025-smartindiahackathon-winner-activity-7404926776474316801-UPGG"
  },
  {
    title: "Hackathon Power Participant",
    description: "Participated and excelled in multiple regional and college-level hackathons.",
    year: "2023-2024"
  },
  {
    title: "College Event Coordinator",
    description: "Successfully led and coordinated technical and cultural events at MVP KBTCOE.",
    year: "2024"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "XML", "Tailwind CSS", "React"]
  },
  {
    title: "Backend",
    skills: ["Java", "Python", "Dart", "C++", "Node.js"]
  },
  {
    title: "Databases",
    skills: ["SQL", "MongoDB", "Firebase", "PostgreSQL"]
  },
  {
    title: "Tools & Platforms",
    skills: ["Flutter", "Android Studio", "Figma", "FlutterFlow", "AI Studio"]
  }
];

export const NAV_LINKS = [
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];