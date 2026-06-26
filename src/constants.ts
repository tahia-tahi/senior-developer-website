import { Home, User, Code, Briefcase, Award, Headphones, Mail } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Skills', href: '#skills', icon: Code },
  { name: 'Projects', href: '#projects', icon: Briefcase },
  { name: 'Experience', href: '#experience', icon: Award },
  { name: 'Services', href: '#services', icon: Headphones },
  { name: 'Contact', href: '#contact', icon: Mail },
];

export const SKILLS = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    icon: '💻'
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Firebase'],
    icon: '⚙️'
  },
  {
    category: 'CMS & Tools',
    items: ['WordPress', 'Git', 'Figma', 'Vercel'],
    icon: '🛠️'
  },
  {
    category: 'Optimization',
    items: ['SEO', 'Core Web Vitals', 'Unit Testing'],
    icon: '🚀'
  }
];

export const PROJECTS = [
  {
    name: 'E-commerce Platform',
    problem: 'Client needed a fast and scalable online store with high transaction volume.',
    solution: 'Built a responsive and optimized platform using Next.js and Stripe integration.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    impact: 'Improved performance by 40% and increased conversions by 25%.',
    image: 'https://picsum.photos/seed/shop/800/600'
  },
  {
    name: 'AI Content Manager',
    problem: 'Marketing teams spent too much time manually categorizing content.',
    solution: 'Implemented an automated tagging system using Gemini API and vector databases.',
    tech: ['TypeScript', 'Gemini API', 'PostgreSQL'],
    impact: 'Reduced manual effort by 60% and improved search accuracy.',
    image: 'https://picsum.photos/seed/ai/800/600'
  },
  {
    name: 'Real-time Analytics Dashboard',
    problem: 'Legacy system had 10 second latency for data updates.',
    solution: 'Rebuilt using WebSockets and a optimized Redis cache layer.',
    tech: ['React', 'Socket.io', 'Redis', 'D3.js'],
    impact: 'Achieved sub-200ms latency for real-time visualization.',
    image: 'https://picsum.photos/seed/data/800/600'
  }
];

export const EXPERIENCE = [
  {
    role: 'Senior Web Developer',
    company: 'TechFlow Solutions',
    period: '2020 – Present',
    description: 'Lead developer for high-traffic enterprise applications. Mentored junior staff and architected scalable solutions.'
  },
  {
    role: 'Fullstack Developer',
    company: 'Creative Studio',
    period: '2017 – 2020',
    description: 'Developed custom WordPress themes and specialized React components for niche industry clients.'
  }
];

export const SERVICES = [
  {
    title: 'Web Design',
    description: 'Modern, intuitive, and accessible user interfaces that engage customers.',
    icon: 'palette'
  },
  {
    title: 'WordPress Development',
    description: 'Custom themes and performance-optimized plugins tailored to your business.',
    icon: 'layout'
  },
  {
    title: 'Website Optimization',
    description: 'Boosting performance and SEO scores to ensure maximum visibility.',
    icon: 'zap'
  },
  {
    title: 'Video Editing',
    description: 'Engaging video content for marketing and brand storytelling.',
    icon: 'video'
  }
];
