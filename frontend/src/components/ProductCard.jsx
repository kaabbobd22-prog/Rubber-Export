import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ProductCard = ({ name, category, image, specs, slug }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-gray-100 shadow-sm overflow-hidden group relative flex flex-col h-full"
    >
      {/* Dynamic Link wrapper */}
      <Link to={`/product/${slug}`} className="flex flex-col h-full">
        
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-gray-100">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Badge */}
          <div className="absolute top-4 left-4 bg-brand-accent text-brand-dark text-[10px] font-bold px-3 py-1 uppercase tracking-widest shadow-sm">
            {category}
          </div>
          {/* Hover Icon */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 p-2 text-brand-dark">
            <ArrowUpRight size={16} />
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-brand-dark mb-4 uppercase tracking-tight group-hover:text-brand-accent transition-colors">
            {name}
          </h3>
          
          {/* Specifications Preview */}
          <div className="space-y-2 mb-8 flex-1">
            {specs.map((spec, index) => (
              <div key={index} className="flex justify-between text-[11px] border-b border-gray-50 pb-2">
                <span className="text-gray-400 uppercase tracking-wider font-medium">{spec.label}</span>
                <span className="font-bold text-brand-dark italic">{spec.value}</span>
              </div>
            ))}
          </div>
          
          {/* Action Button (Visual Only) */}
          <div className="w-full border border-brand-dark py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-center transition-all duration-300 group-hover:bg-brand-dark group-hover:text-white">
            View Details
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;