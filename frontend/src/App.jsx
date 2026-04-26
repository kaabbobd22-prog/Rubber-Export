import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Inquiry from './components/Inquiry';
import Quality from './components/Quality'; // Import this
import About from './components/About';     // Import this

// Pages
import ProductDetail from './pages/ProductDetail';
import AdminDashboard from './pages/AdminDashboard';

/**
 * Layout wrapper for the public-facing website
 */
const PublicLayout = () => (
  <main>
    <Navbar />
    <Hero />
    <FeaturedProducts />
    <Quality /> {/* New Section */}
    <About />   {/* New Section */}
    <Inquiry />
    <footer className="bg-brand-dark text-gray-600 py-12 border-t border-brand-gray">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-bold text-white tracking-tighter">
          RUBBER<span className="text-brand-accent">EXPORT</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-center">
          &copy; {new Date().getFullYear()} RubberExport Co. | Global Wholesale Solutions
        </div>
        <div className="flex space-x-6 text-[10px] uppercase tracking-widest">
          <a href="#" className="hover:text-brand-accent">Privacy</a>
          <a href="#" className="hover:text-brand-accent">Terms</a>
        </div>
      </div>
    </footer>
  </main>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page Route */}
        <Route path="/" element={<PublicLayout />} />

        {/* Dynamic Product Detail Route */}
        <Route path="/product/:slug" element={<ProductDetail />} />

        {/* Admin Dashboard Route */}
        {/* In production, you would wrap this with an Auth Guard */}
        <Route path="/admin/*" element={<AdminDashboard />} />

        {/* 404 Fallback */}
        <Route path="*" element={
          <div className="h-screen flex flex-col items-center justify-center bg-brand-dark text-white">
            <h1 className="text-6xl font-bold text-brand-accent">404</h1>
            <p className="uppercase tracking-[0.4em] mt-4">Page Not Found</p>
            <a href="/" className="mt-8 border border-white px-6 py-2 text-xs hover:bg-white hover:text-brand-dark transition-all">Back Home</a>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;