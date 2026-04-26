const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div>
            <span className="text-brand-accent font-black tracking-[0.3em] text-[10px] uppercase block mb-4">The Global Partner</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-8">
              Driving the <br/> <span className="text-slate-500">Rubber Industry</span>
            </h2>
            <div className="space-y-6 text-slate-400 text-lg font-medium leading-relaxed">
              <p>With decades of expertise in natural rubber processing, we have become a trusted Tier-1 supplier for tire manufacturers and industrial consumers worldwide.</p>
              <p>Our operation spans from raw material extraction to advanced smoked sheet processing, ensuring a vertical supply chain that guarantees consistency.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-slate-800">
               <div>
                  <p className="text-3xl font-black text-white">25k+</p>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">MT Annual Supply</p>
               </div>
               <div>
                  <p className="text-3xl font-black text-white">40+</p>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Countries Served</p>
               </div>
               <div>
                  <p className="text-3xl font-black text-brand-accent font-serif italic italic">Grade A</p>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Certified Origin</p>
               </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] bg-brand-gray overflow-hidden shadow-2xl border-8 border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1542362567-b03e00219c42?q=80&w=1000" 
                alt="Factory" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand-accent p-10 hidden md:block">
               <p className="text-brand-dark font-black text-4xl leading-none uppercase tracking-tighter italic">20+ Years<br/>Excellence</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;