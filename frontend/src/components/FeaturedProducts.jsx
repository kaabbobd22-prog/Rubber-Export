import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import API from '../api';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
            const res = await API.get('/products');
            
        // Ekhane amra check korbo backend kivabe data pathachhe
        if (res.data.data) {
          // Jodi wrapped thake: { success: true, data: [...] }
          setProducts(res.data.data);
        } else if (Array.isArray(res.data)) {
          // Jodi direct array thake: [...]
          setProducts(res.data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return (
    <div className="py-20 text-center uppercase tracking-widest text-gray-400 font-bold">
       <span className="animate-pulse">Loading Premium Catalog...</span>
    </div>
  );

  return (
    <section className="py-24 bg-[#FAFAFA]" id="products">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-brand-accent font-bold tracking-[0.2em] text-sm uppercase">Our Catalog</span>
            <h2 className="text-4xl font-bold text-brand-dark mt-2 uppercase tracking-tighter">Export Grade Products</h2>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white border border-dashed border-gray-200">
            <p className="text-gray-400 uppercase tracking-widest text-sm">No products found. Please add from Admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <ProductCard 
                key={product._id} 
                name={product.name}
                category={product.category}
                slug={product.slug || 'no-slug'} // Slug na thakle default
                // Image handling: images[0] na thakle p.image khujbe (Vegetable data-r jonno)
                image={product.images?.[0] || product.image || 'https://via.placeholder.com/400'} 
                specs={[
                  { label: "Grade", value: product.specifications?.grade || product.unit || 'N/A' },
                  { label: "MOQ", value: product.specifications?.moq || 'Contact Us' },
                  { label: "Availability", value: product.specifications?.availability || 'In Stock' }
                ]}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;