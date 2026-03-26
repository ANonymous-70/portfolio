import { Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-100 mt-24">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        <div className="flex space-x-6 mb-6">
          <a href="mailto:saideepthi.vemula9@gmail.com" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Email">
            <Mail size={24} />
          </a>
          <a href="https://www.linkedin.com/in/saideepthivemula/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="LinkedIn">
            <Linkedin size={24} />
          </a>
        </div>
        <p className="text-slate-500 text-sm text-center">
          © {new Date().getFullYear()} Sai Deepthi Vemula. Designed & Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
