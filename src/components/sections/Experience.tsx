'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Briefcase } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Technical Systems Engineer Intern',
    company: 'ShipCube | DoneBoard',
    location: 'Fresno, CA',
    period: 'Sep 2024 — Mar 2026',
    description: [
      'Managed lifecycle operations (imaging, provisioning, wiping, redeployment) for 1000+ enterprise devices.',
      'Implemented endpoint management using Jamf Pro and Microsoft Intune for macOS and Windows devices.',
      'Troubleshot hardware, OS, and network issues to ensure system reliability.',
    ]
  },
  {
    role: 'Systems Engineer',
    company: 'TCS (Equifax)',
    location: 'Hyderabad, India',
    period: 'Aug 2022 — Jul 2024',
    description: [
      'Built scalable credit score pipelines using Equifax data for 100+ companies on GCP (Compute Engine).',
      'Orchestrated workflows using Apache Airflow (DAGs) for data ingestion and processing.',
      'Deployed containerized workloads on GKE, improving scalability and reliability.',
      'Optimized data pipelines, reducing processing time by 30% and increasing throughput.',
    ]
  },
  {
    role: 'Software Development Intern',
    company: 'Montessori Group',
    location: 'Remote, India',
    period: 'Aug 2019 — Jul 2022',
    description: [
      'Developed end-to-end web applications using JavaScript, HTML, CSS, and backend APIs.',
      'Led Agile sprints, including planning, task breakdown, and sprint reviews, improving team productivity.',
      'Debugged and resolved production issues, ensuring stable and reliable application behavior.',
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Experience" 
          subtitle="My professional journey and track record of delivering impact."
        />

        <div className="max-w-4xl mx-auto mt-16 relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-slate-200"></div>

          {EXPERIENCES.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-24 mb-16 last:mb-0"
            >
              <div className="absolute left-[-24px] md:left-4 top-1 w-12 h-12 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center z-10 text-blue-600">
                <Briefcase size={20} />
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-xl font-semibold font-poppins text-slate-900">{exp.role}</h3>
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                
                <h4 className="text-lg text-slate-600 font-medium mb-6">
                  {exp.company} <span className="text-slate-400 font-normal">| {exp.location}</span>
                </h4>
                
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-slate-600 flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0"></span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
