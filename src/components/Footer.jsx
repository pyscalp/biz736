import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-text-main">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <FileText className="h-8 w-8 text-accent" />
              <span className="font-bold text-xl">kontrak yang</span>
            </Link>
            <p className="text-sm text-slate-400">
              Simplifying contract management for modern businesses. Efficiency, clarity, and security in every agreement.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-base text-slate-400 hover:text-accent">About</Link></li>
              <li><Link to="/services" className="text-base text-slate-400 hover:text-accent">Services</Link></li>
              <li><Link to="/gallery" className="text-base text-slate-400 hover:text-accent">Gallery</Link></li>
              <li><Link to="/contact" className="text-base text-slate-400 hover:text-accent">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start">
                <MapPin className="flex-shrink-0 h-5 w-5 text-accent mt-0.5" />
                <span className="ml-3 text-base text-slate-400">123 Business Rd, Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center">
                <Phone className="flex-shrink-0 h-5 w-5 text-accent" />
                <span className="ml-3 text-base text-slate-400">+62 123 4567 890</span>
              </li>
              <li className="flex items-center">
                <Mail className="flex-shrink-0 h-5 w-5 text-accent" />
                <span className="ml-3 text-base text-slate-400">hello@kontrakyang.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-slate-400 hover:text-accent">Privacy Policy</a></li>
              <li><a href="#" className="text-base text-slate-400 hover:text-accent">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-secondary pt-8 text-center">
          <p className="text-base text-slate-400">&copy; {year} kontrak yang. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;