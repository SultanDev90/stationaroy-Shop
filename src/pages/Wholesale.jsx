import React from 'react';
import { CheckCircle, Users, Globe, Zap } from 'lucide-react';

const Wholesale = () => {
  return (
    <div className="pt-24">
      <header className="bg-black text-white py-32 text-center">
        <div className="container mx-auto px-6">
          <span className="inline-block px-4 py-2 bg-white/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-white/10">
            Partner with us
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">Wholesale <span className="text-accent">Solutions</span></h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">Empowering retailers and organizations with bulk stationery supply management.</p>
        </div>
      </header>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center">
              <div className="flex justify-center mb-6"><Zap size={48} className="text-accent" /></div>
              <h3 className="text-2xl font-bold mb-4">Direct Sourcing</h3>
              <p className="text-neutral-500">We source directly from manufacturers to ensure you get the most competitive pricing in the market.</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-6"><Users size={48} className="text-accent" /></div>
              <h3 className="text-2xl font-bold mb-4">Dedicated Support</h3>
              <p className="text-neutral-500">Your business will have a dedicated account manager to handle all your recurring orders and special requests.</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-6"><Globe size={48} className="text-accent" /></div>
              <h3 className="text-2xl font-bold mb-4">Nationwide Shipping</h3>
              <p className="text-neutral-500">Our robust logistics network delivers to every corner of the country with real-time tracking.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Partnership Tiers</h2>
            <p className="text-neutral-500">Select the tier that best fits your business scale.</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-12 rounded-3xl border border-neutral-100 flex flex-col transition-all hover:shadow-2xl">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold mb-2">Retail Partner</h3>
                <p className="text-sm text-neutral-400">For small stationery shops</p>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3 text-neutral-600"><CheckCircle size={18} className="text-green-500" /> Minimum order $500</li>
                <li className="flex items-center gap-3 text-neutral-600"><CheckCircle size={18} className="text-green-500" /> Standard Wholesale Pricing</li>
                <li className="flex items-center gap-3 text-neutral-600"><CheckCircle size={18} className="text-green-500" /> Online Portal Access</li>
              </ul>
              <button className="w-full py-4 border border-neutral-200 rounded-xl font-bold hover:bg-black hover:text-white transition-all">
                Apply Now
              </button>
            </div>

            <div className="bg-black text-white p-12 rounded-[32px] flex flex-col scale-105 shadow-2xl relative z-10 border border-accent/20">
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Popular</span>
              </div>
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold mb-2 text-white">Corporate Supply</h3>
                <p className="text-sm text-neutral-400">For large organizations</p>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3 text-neutral-300"><CheckCircle size={18} className="text-accent" /> Custom Monthly Bundles</li>
                <li className="flex items-center gap-3 text-neutral-300"><CheckCircle size={18} className="text-accent" /> Priority Support</li>
                <li className="flex items-center gap-3 text-neutral-300"><CheckCircle size={18} className="text-accent" /> Credit Terms Available</li>
                <li className="flex items-center gap-3 text-neutral-300"><CheckCircle size={18} className="text-accent" /> Free Delivery</li>
              </ul>
              <button className="w-full py-4 bg-accent text-white rounded-xl font-bold hover:bg-white hover:text-black transition-all">
                Contact Sales
              </button>
            </div>

            <div className="bg-white p-12 rounded-3xl border border-neutral-100 flex flex-col transition-all hover:shadow-2xl">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold mb-2">Distributor</h3>
                <p className="text-sm text-neutral-400">For regional wholesalers</p>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3 text-neutral-600"><CheckCircle size={18} className="text-green-500" /> Bulk Pallet Pricing</li>
                <li className="flex items-center gap-3 text-neutral-600"><CheckCircle size={18} className="text-green-500" /> Exclusive Territories</li>
                <li className="flex items-center gap-3 text-neutral-600"><CheckCircle size={18} className="text-green-500" /> Marketing Support</li>
              </ul>
              <button className="w-full py-4 border border-neutral-200 rounded-xl font-bold hover:bg-black hover:text-white transition-all">
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Wholesale;

