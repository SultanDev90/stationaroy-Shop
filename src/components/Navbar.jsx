import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Wholesale', path: '/wholesale' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
      isScrolled ? 'bg-white/80 backdrop-blur-xl h-20 shadow-sm' : 'h-24'
    } flex items-center`}>
      <div className="container mx-auto px-6 flex justify-between items-center w-full">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="Logo" className="h-12 w-12 object-contain rounded-full shadow-md" />
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight tracking-wide">MA QUTUB KHANA</span>
            <span className="text-[10px] text-neutral-500 font-medium tracking-[0.2em]">STATIONERY MART</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-sm font-medium uppercase tracking-widest relative group transition-colors ${
                location.pathname === link.path ? 'text-primary' : 'text-neutral-500 hover:text-primary'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-accent transition-all duration-300 ${
                location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden lg:block bg-primary text-white px-6 py-2.5 rounded-md text-sm font-semibold uppercase tracking-wider hover:bg-accent transition-all">
            Inquiry
          </button>
          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[999] flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <button 
          className="absolute top-8 right-8 p-2"
          onClick={() => setIsMenuOpen(false)}
        >
          <X size={32} />
        </button>
        <div className="flex flex-col gap-8 text-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-2xl font-semibold uppercase tracking-widest"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button className="mt-4 bg-primary text-white px-10 py-4 rounded-md font-bold uppercase tracking-widest">
            Wholesale Inquiry
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

