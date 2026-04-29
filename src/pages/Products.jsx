import React from 'react';

const categories = [
  { id: 1, name: 'Writing Instruments', count: '120+ Items', icon: '🖋️' },
  { id: 2, name: 'Paper & Notebooks', count: '85 Items', icon: '📖' },
  { id: 3, name: 'Art Supplies', count: '200+ Items', icon: '🎨' },
  { id: 4, name: 'Office Essentials', count: '150 Items', icon: '📎' },
  { id: 5, name: 'Architectural Tools', count: '45 Items', icon: '📐' },
  { id: 6, name: 'Gift Sets', count: '30 Items', icon: '🎁' },
];

const Products = () => {
  return (
    <div className="pt-24">
      <header className="bg-neutral-50 py-20 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">Our <span className="text-accent">Collection</span></h1>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">Explore our curated selection of premium stationery and wholesale supplies.</p>
        </div>
      </header>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map(cat => (
              <div key={cat.id} className="p-10 border border-neutral-100 rounded-2xl text-center transition-all hover:border-accent hover:shadow-xl hover:-translate-y-1">
                <span className="text-5xl block mb-6">{cat.icon}</span>
                <h3 className="text-2xl font-bold mb-2">{cat.name}</h3>
                <span className="text-xs text-neutral-400 uppercase tracking-widest block mb-6">{cat.count}</span>
                <button className="px-6 py-2 border border-neutral-200 rounded-full text-sm font-semibold hover:bg-black hover:text-white transition-all">
                  View All
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold">Best Sellers</h2>
              <p className="text-neutral-500 mt-2">Most requested items by our retail partners.</p>
            </div>
            <button className="text-primary font-bold hover:text-accent transition-colors">Browse All Items →</button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="relative h-64 overflow-hidden">
                  <img src="/assets/products.png" alt="Product" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">New Arrival</div>
                </div>
                <div className="p-6">
                  <span className="text-[10px] text-accent font-bold uppercase tracking-widest mb-2 block">Premium Series</span>
                  <h4 className="text-xl font-bold mb-4">Luxury Fountain Pen Set</h4>
                  <div className="mb-6">
                    <span className="text-neutral-400 font-medium italic">Wholesale Inquiry Only</span>
                  </div>
                  <button className="w-full py-3 bg-neutral-100 text-primary rounded-lg font-bold hover:bg-black hover:text-white transition-all">
                    Add to Inquiry
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;

