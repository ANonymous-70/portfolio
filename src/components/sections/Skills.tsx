'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Cloud, Server, Wrench, Code, Layout, Layers } from 'lucide-react';

const SKILLS_DATA = [
  {
    category: 'Cloud Platforms',
    icon: Cloud,
    skills: ['AWS (EC2, S3, Lambda, VPC)', 'Google Cloud Platform', 'Compute Engine', 'Cloud Storage'],
  },
  {
    category: 'DevOps & Containers',
    icon: Server,
    skills: ['Kubernetes', 'Docker', 'Jenkins', 'Apache Airflow'],
  },
  {
    category: 'Endpoint Management',
    icon: Layers,
    skills: ['Jamf Pro', 'Microsoft Intune', 'Device Lifecycle', 'Provisioning'],
  },
  {
    category: 'Programming & Scripts',
    icon: Code,
    skills: ['Python', 'JavaScript / Node.js', 'Java', 'C++', 'Shell Scripting', 'YAML'],
  },
  {
    category: 'Web & Full Stack',
    icon: Layout,
    skills: ['React.js', 'REST APIs', 'HTML / CSS', 'Backend Services'],
  },
  {
    category: 'Tools & Networking',
    icon: Wrench,
    skills: ['Jira', 'ServiceNow', 'Postman', 'TCP/IP', 'DNS / DHCP', 'Linux Admin'],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Technical Skills" 
          subtitle="My toolkit across infrastructure, development, and operations."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SKILLS_DATA.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-semibold font-poppins text-slate-900 mb-4">{group.category}</h3>
                <ul className="space-y-2">
                  {group.skills.map((skill, i) => (
                    <li key={i} className="text-slate-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 opacity-50"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
