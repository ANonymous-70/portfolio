'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="About Me" 
          subtitle="A brief introduction to my background and expertise."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-8 prose prose-lg prose-slate"
          >
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              I am a Cloud Developer and Systems Engineer with <strong>4+ years of experience</strong> in designing, automating, and deploying scalable cloud-native solutions. My expertise spans across major cloud platforms including <span className="font-semibold text-slate-900 border-b-2 border-blue-200">AWS</span> and <span className="font-semibold text-slate-900 border-b-2 border-blue-200">Google Cloud Platform</span>.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              Throughout my career, I have cultivated strong skills in multi-cloud architecture, infrastructure automation, CI/CD pipelines, and endpoint management. I thrive at the intersection of development and operations, utilizing modern tools like Kubernetes, Docker, Jenkins, and Airflow to build efficient, production-ready systems.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              Currently pursuing a Master of Science in Computer Science at Williams Jessup University. I am passionate about optimizing data pipelines, managing large-scale device fleets, and leveraging automation to solve complex technical challenges.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-4"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110 duration-500"></div>
              <h3 className="text-xl font-semibold font-poppins text-slate-900 mb-6">Quick Facts</h3>
              <ul className="space-y-4">
                <li className="flex flex-col">
                  <span className="text-sm text-slate-400 font-medium">Experience</span>
                  <span className="text-slate-700 font-medium">4+ Years</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-sm text-slate-400 font-medium">Education</span>
                  <span className="text-slate-700 font-medium">M.S. Computer Science</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-sm text-slate-400 font-medium">Location</span>
                  <span className="text-slate-700 font-medium">San Jose, CA</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
