'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Network, Activity, PieChart, ArrowUpRight, ExternalLink, CheckCircle } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Encrypted Traffic Detection',
    description: 'Developed a machine learning model to classify encrypted and plaintext network traffic using packet metadata, feature extraction, and statistical characteristics.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    icon: Network,
  },
  {
    title: 'Car Price Prediction Model',
    description: 'Built a predictive regression model (Linear & Random Forest) to estimate vehicle prices using historical automotive datasets. Optimized via feature engineering.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'NumPy'],
    icon: Activity,
  },
  {
    title: 'Customer Segmentation (K-Means)',
    description: 'Implemented K-Means clustering algorithm to group customers based on purchasing behavior and spending patterns, visually supporting data-driven business insights.',
    tags: ['Python', 'Scikit-learn', 'Seaborn', 'K-Means'],
    icon: PieChart,
  }
];

const DONEBOARD_FEATURES = [
  "Timesheet & Workforce Management",
  "Device Logistics & Tracking",
  "Inventory & Supply Chain Management",
  "Backend Architecture & Data Management",
  "Frontend Engineering & UX"
];

const DONEBOARD_TECH = [
  "Next.js", "React 19", "TypeScript", "Tailwind CSS", "ShadCN UI", "Framer", "Recharts",
  "Node.js", "Prisma", "PostgreSQL", "NextAuth.js"
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A selection of enterprise platforms, machine learning models, and data engineering projects."
        />

        {/* Featured Premium Project: DoneBoard */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900 rounded-[2rem] p-8 md:p-12 mb-20 shadow-2xl border border-slate-800 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 relative z-10">
            <div className="lg:w-2/3">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 bg-blue-600/20 text-blue-400 text-xs font-semibold tracking-wider uppercase rounded-full border border-blue-500/30">
                  Featured Case Study
                </span>
                <span className="text-slate-400 font-medium text-sm">2026</span>
              </div>
              
              <h3 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">
                Back to Work - DoneBoard
              </h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Designed and developed a full-stack enterprise-grade operations platform collaboratively with <strong>Harshith Sai</strong>. The platform streamlines internal workflows including timesheet management, device logistics, and inventory tracking with a scalable architecture supporting real-time operations and RBAC.
              </p>

              <div className="mb-8">
                <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle size={18} className="text-blue-400" /> Key Engineering Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DONEBOARD_FEATURES.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-10">
                {DONEBOARD_TECH.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-medium rounded-full border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://doneboard-app.vercel.app/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20"
                >
                  View Live Demo
                  <ExternalLink size={18} />
                </a>
                <div className="flex flex-col justify-center px-5 py-2 border border-slate-700 rounded-full bg-slate-800/50">
                  <div className="flex gap-4">
                    <span className="text-xs text-slate-400 uppercase tracking-widest leading-loose">Email:</span>
                    <span className="text-sm font-medium text-slate-200">test@gmail.com</span>
                  </div>
                  <div className="flex gap-4 mt-0.5">
                    <span className="text-xs text-slate-400 uppercase tracking-widest">Pass:</span>
                    <span className="text-sm font-medium text-slate-200">test@123</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Visual Decorative abstract code window block */}
            <div className="hidden lg:flex lg:w-1/3 items-center justify-center">
              <div className="w-full bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl transform hover:scale-105 transition-transform duration-500 relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-700 rounded w-full"></div>
                  <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                  <div className="h-4 bg-slate-700 rounded w-full"></div>
                  <div className="h-24 bg-slate-700/50 rounded mt-8 border border-slate-600 border-dashed flex flex-col items-center justify-center text-slate-500 text-sm">
                    <span>Operations Dashboard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <h3 className="text-2xl font-bold font-poppins text-slate-900 mb-8 mt-16">
          Machine Learning & Data Models
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => {
            const Icon = project.icon;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white border border-slate-200 rounded-3xl p-8 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-500 overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <ArrowUpRight className="text-blue-600" size={24} />
                </div>
                
                <div className="w-14 h-14 bg-slate-50 text-slate-700 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center mb-8 transition-colors duration-500 pointer-events-none">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-xl font-bold font-poppins text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-8 h-32">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
