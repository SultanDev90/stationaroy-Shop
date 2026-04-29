import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24">
      <header className="bg-neutral-50 py-20 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">Get in <span className="text-accent">Touch</span></h1>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">Have questions about wholesale orders or specific products? We're here to help.</p>
        </div>
      </header>

      <section className="py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-20">
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="w-14 h-14 bg-accent-soft text-accent rounded-full flex items-center justify-center shrink-0"><MapPin /></div>
              <div>
                <h3 className="text-xl font-bold mb-2">Location</h3>
                <p className="text-neutral-500 leading-relaxed">MA Qutub Khana, Stationery Mart, Main Bazar Road, Pakistan</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="w-14 h-14 bg-accent-soft text-accent rounded-full flex items-center justify-center shrink-0"><Phone /></div>
              <div>
                <h3 className="text-xl font-bold mb-2">Phone</h3>
                <p className="text-neutral-500">0312-8306207</p>
                <p className="text-neutral-500">0340-1217881</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-accent-soft text-accent rounded-full flex items-center justify-center shrink-0"><Mail /></div>
              <div>
                <h3 className="text-xl font-bold mb-2">Email</h3>
                <p className="text-neutral-500">info@maqutubkhana.com</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-accent-soft text-accent rounded-full flex items-center justify-center shrink-0"><Clock /></div>
              <div>
                <h3 className="text-xl font-bold mb-2">Business Hours</h3>
                <p className="text-neutral-500">Mon - Sat: 9:00 AM - 9:00 PM</p>
                <p className="text-neutral-500">Sunday: Closed</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 lg:p-16 rounded-[40px] shadow-2xl border border-neutral-50">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full p-4 bg-neutral-50 border border-neutral-100 rounded-xl focus:ring-2 focus:ring-accent outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full p-4 bg-neutral-50 border border-neutral-100 rounded-xl focus:ring-2 focus:ring-accent outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-700">Subject</label>
                <select className="w-full p-4 bg-neutral-50 border border-neutral-100 rounded-xl focus:ring-2 focus:ring-accent outline-none transition-all">
                  <option>General Inquiry</option>
                  <option>Wholesale Partnership</option>
                  <option>Product Availability</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-700">Message</label>
                <textarea rows="5" placeholder="How can we help you?" className="w-full p-4 bg-neutral-50 border border-neutral-100 rounded-xl focus:ring-2 focus:ring-accent outline-none transition-all"></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-black text-white rounded-xl font-bold text-lg hover:bg-accent hover:-translate-y-1 transition-all active:scale-95 shadow-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <div className="h-[400px] w-full grayscale contrast-125 opacity-30 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" alt="Map" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

export default Contact;

