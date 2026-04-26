import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md py-3 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-white tracking-tighter">
          RUBBER<span className="text-brand-accent italic font-light">EXPORT</span>
        </Link>
        
        <div className="hidden md:flex space-x-10 text-[11px] font-black uppercase tracking-[0.2em] text-gray-300">
          <Link to="/" className="hover:text-brand-accent transition-colors">Home</Link>
          <button onClick={() => scrollToSection('products')} className="hover:text-brand-accent transition-colors">Products</button>
          <button onClick={() => scrollToSection('quality')} className="hover:text-brand-accent transition-colors">Quality</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-brand-accent transition-colors">About Us</button>
        </div>

        <button 
          onClick={() => scrollToSection('contact')}
          className="bg-brand-accent text-brand-dark px-6 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-lg active:scale-95"
        >
          Request Quote
        </button>
      </div>
    </nav>
  );
};

export default Navbar;