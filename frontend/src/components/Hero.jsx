import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-brand-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1530648672449-81f6c723e2f1?q=80&w=2000" 
          alt="Industrial Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-brand-accent font-semibold tracking-widest uppercase mb-4 block">
            Premium Industrial Export
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Reliable Wholesale <br /> 
            <span className="text-brand-accent">Rubber Solutions</span>
          </h1>
          <p className="text-gray-300 text-lg mb-10 max-w-xl">
            Sourcing high-grade RSS 1, RSS 2, and Tilex rubber sheets for global manufacturing leaders. 
            Quality assured, export-ready, and bulk supply guaranteed.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-accent hover:bg-yellow-600 text-brand-dark px-8 py-4 font-bold transition-all uppercase tracking-wider">
              Explore Products
            </button>
            <button className="border border-white text-white hover:bg-white hover:text-brand-dark px-8 py-4 font-bold transition-all uppercase tracking-wider">
              Request Quote
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;