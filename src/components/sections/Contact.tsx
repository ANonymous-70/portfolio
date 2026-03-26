'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, MapPin, Send, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to send message');
      
      setSubmitStatus('success');
      reset();
      
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto bg-blue-600 rounded-[2rem] p-8 md:p-16 relative overflow-hidden shadow-2xl shadow-blue-900/20"
        >
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
            {/* Left Column: Text & Links */}
            <div className="text-white">
              <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-6 tracking-tight">
                Let's build something scalable.
              </h2>
              
              <p className="text-blue-100 text-lg mb-12 leading-relaxed">
                Whether you have a strategic cloud project, need infrastructure consulting, or just want to say hello, I'd love to connect.
              </p>

              <div className="space-y-6">
                <a 
                  href="mailto:saideepthi.vemula9@gmail.com"
                  className="group flex items-center gap-4 text-blue-50 hover:text-white transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-blue-200">Email Me</span>
                    <span className="font-medium">saideepthi.vemula9@gmail.com</span>
                  </div>
                </a>
                
                <a 
                  href="https://www.linkedin.com/in/saideepthivemula/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 text-blue-50 hover:text-white transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-colors">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-blue-200">Connect</span>
                    <span className="font-medium">linkedin.com/in/saideepthivemula</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-blue-50">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-blue-200">Location</span>
                    <span className="font-medium">San Jose, California | +1 559-573-2570</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Automated Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 font-poppins">Send a Message</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input 
                    id="name"
                    {...register('name', { required: 'Name is required' })}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all text-slate-900`}
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input 
                    id="email"
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all text-slate-900`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea 
                    id="message"
                    rows={4}
                    {...register('message', { required: 'Message is required' })}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all text-slate-900 resize-none`}
                    placeholder="How can I help you?"
                  />
                  {errors.message && <span className="text-red-500 text-xs mt-1">{errors.message.message}</span>}
                </div>

                <button 
                  type="submit" 
                  disabled={submitStatus === 'submitting'}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitStatus === 'submitting' ? (
                    <><Loader2 size={18} className="animate-spin" /> Sending...</>
                  ) : submitStatus === 'success' ? (
                    <><CheckCircle size={18} /> Message Sent!</>
                  ) : submitStatus === 'error' ? (
                    <><XCircle size={18} /> Error Sending</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </button>
              </form>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
