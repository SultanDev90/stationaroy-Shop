import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-50 pt-24 pb-12 border-t border-neutral-100">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img src="/assets/logo.png" alt="Logo" className="h-14 w-14 object-contain rounded-full shadow-sm" />
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-widest">MA QUTUB KHANA</span>
                <span className="text-[10px] text-neutral-400 font-medium tracking-[0.1em]">STATIONERY MART</span>
              </div>
            </Link>
            <p className="text-neutral-500 text-sm leading-relaxed max-w-xs">
              Premier wholesale stationery provider since 1998. 
              Quality tools for quality work and professional excellence.
            </p>
            <div className="flex gap-4">
              {[Globe, Mail, Phone, MapPin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-neutral-200 rounded-full flex items-center justify-center text-neutral-400 hover:bg-black hover:text-white hover:border-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase text-xs tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><Link to="/" className="hover:text-primary hover:pl-2 transition-all">Home</Link></li>
              <li><Link to="/products" className="hover:text-primary hover:pl-2 transition-all">Products</Link></li>
              <li><Link to="/wholesale" className="hover:text-primary hover:pl-2 transition-all">Wholesale</Link></li>
              <li><Link to="/contact" className="hover:text-primary hover:pl-2 transition-all">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase text-xs tracking-widest">Categories</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-primary hover:pl-2 transition-all">Writing Instruments</a></li>
              <li><a href="#" className="hover:text-primary hover:pl-2 transition-all">Paper & Notebooks</a></li>
              <li><a href="#" className="hover:text-primary hover:pl-2 transition-all">Art Supplies</a></li>
              <li><a href="#" className="hover:text-primary hover:pl-2 transition-all">Office Essentials</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold mb-2 uppercase text-xs tracking-widest">Newsletter</h4>
            <p className="text-sm text-neutral-500">Get updates on new stock and exclusive wholesale deals.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Email" className="flex-grow bg-white border border-neutral-200 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-accent outline-none" />
              <button type="submit" className="bg-black text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-accent transition-all">Join</button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] text-neutral-400">
          <p>&copy; 2026 MA Qutub Khana & Whole Sale Stationery Mart. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

