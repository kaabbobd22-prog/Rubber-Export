import { ShieldCheck, Microscope, Award, Factory } from 'lucide-react';

const Quality = () => {
  const steps = [
    { icon: <Factory />, title: "Sourcing", desc: "Premium latex from certified sustainable plantations." },
    { icon: <Microscope />, title: "Testing", desc: "Multi-stage laboratory analysis for ash and moisture." },
    { icon: <ShieldCheck />, title: "Grading", desc: "Strict visual and technical grading (RSS 1-5)." },
    { icon: <Award />, title: "Compliance", desc: "International ASTM and ISO standards export ready." },
  ];

  return (
    <section id="quality" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <span className="text-brand-accent font-black tracking-[0.3em] text-[10px] uppercase block mb-4 italic">Uncompromising Standards</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-6">
            Engineered for <br/> <span className="text-gray-300">Global Excellence</span>
          </h2>
          <p className="text-slate-500 text-lg">Every Metric Ton of our rubber undergoes rigorous quality audits before it leaves our facility.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="group p-8 border border-slate-100 hover:border-brand-accent transition-all duration-500 hover:shadow-2xl">
              <div className="text-brand-accent mb-6 transform group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h4 className="text-slate-900 font-black uppercase tracking-widest text-sm mb-4">{step.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Quality;