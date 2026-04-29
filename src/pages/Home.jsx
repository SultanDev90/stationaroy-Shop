import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Package, Truck, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const featureRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      const tl = gsap.timeline();
      tl.from('.hero-title', { y: 100, opacity: 0, duration: 1, ease: 'power4.out' })
        .from('.hero-p', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .from('.hero-btns', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .from('.hero-img-box', { scale: 1.1, opacity: 0, duration: 1.5, ease: 'power2.out' }, 0);

      // Scroll Animations
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: featureRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-24 bg-gradient-to-b from-white to-neutral-50" ref={heroRef}>
        <div className="container mx-auto px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-2 bg-accent-soft text-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Premium Stationery & Wholesale
            </span>
            <h1 className="hero-title text-5xl lg:text-8xl font-bold leading-[1.1] mb-6">
              Elegance in Every <span className="text-accent">Stroke.</span>
            </h1>
            <p className="hero-p text-lg text-neutral-600 max-w-xl mb-10 mx-auto lg:mx-0">
              Your one-stop destination for premium office supplies, architectural tools, 
              and wholesale stationery. Quality that empowers your productivity.
            </p>
            <div className="hero-btns flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="primary-btn bg-black text-white px-8 py-4 rounded-lg flex items-center gap-2">
                Explore Collection <ArrowRight size={18} />
              </button>
              <button className="secondary-btn border border-neutral-200 px-8 py-4 rounded-lg">
                Wholesale Portal
              </button>
            </div>
          </div>
          <div className="hero-img-box relative">
            <img src="/assets/hero.png" alt="Premium Stationery" className="w-full rounded-3xl shadow-2xl" />
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl hidden md:flex flex-col">
              <span className="font-outfit text-4xl font-bold text-accent">25+</span>
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Years of Quality</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white" ref={featureRef}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Why Choose <span className="text-accent">MA Qutub Khana?</span></h2>
            <p className="text-neutral-500">We combine tradition with modern excellence to provide the best tools for your work.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="feature-card p-10 bg-neutral-50 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:-translate-y-2 group">
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform"><Package size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Bulk Supplies</h3>
              <p className="text-neutral-500 leading-relaxed">Comprehensive wholesale solutions for offices, schools, and retailers nationwide.</p>
            </div>
            <div className="feature-card p-10 bg-neutral-50 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:-translate-y-2 group">
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform"><Truck size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
              <p className="text-neutral-500 leading-relaxed">Efficient logistics network ensuring your supplies reach you when you need them.</p>
            </div>
            <div className="feature-card p-10 bg-neutral-50 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:-translate-y-2 group">
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform"><Award size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Premium Quality</h3>
              <p className="text-neutral-500 leading-relaxed">Handpicked stationery from global brands ensuring durability and excellence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Preview */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.2fr] bg-black text-white rounded-[40px] overflow-hidden">
            <div className="p-12 lg:p-20 flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-6">Wholesale Partnership</h2>
              <p className="text-neutral-400 mb-8 leading-relaxed">Looking to stock your retail outlet or equip a large organization? Our wholesale mart offers unbeatable prices and bulk inventory management.</p>
              <ul className="space-y-4 mb-10 text-neutral-300">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-accent/20 text-accent flex items-center justify-center rounded-full text-[10px]">✓</div>
                  Volume Discounts
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-accent/20 text-accent flex items-center justify-center rounded-full text-[10px]">✓</div>
                  Dedicated Account Manager
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-accent/20 text-accent flex items-center justify-center rounded-full text-[10px]">✓</div>
                  Customized Invoicing
                </li>
              </ul>
              <button className="bg-accent text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-black transition-all self-start">
                Request Wholesale Quote
              </button>
            </div>
            <div className="relative h-[400px] lg:h-auto">
              <img src="/assets/wholesale.png" alt="Wholesale" className="absolute inset-0 w-full h-full object-cover opacity-80" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

