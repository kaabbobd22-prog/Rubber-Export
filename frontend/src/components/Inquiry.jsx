import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Globe } from 'lucide-react';
import axios from 'axios';

const Inquiry = () => {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    product: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Backend API call (Make sure your backend is running on port 5000)
      const res = await axios.post('http://localhost:5000/api/inquiries', formData);
      
      if (res.data.success) {
        setSuccess(true);
        // Reset form after 3 seconds
        setTimeout(() => {
          setSuccess(false);
          setFormData({ fullName: '', email: '', companyName: '', product: '', message: '' });
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      alert("Error sending inquiry. Please check if the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-brand-dark text-white overflow-hidden" id="contact">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Trust & Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-accent font-bold tracking-[0.2em] text-sm uppercase mb-4 block">
              Global Supply Chain
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight uppercase tracking-tighter">
              Ready to scale your <br /> <span className="text-brand-accent">Production?</span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              Get direct wholesale pricing for premium rubber grades. We handle everything from quality inspection to export logistics.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-gray text-brand-accent">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide">Guaranteed Quality</h4>
                  <p className="text-sm text-gray-500">Every batch is tested to meet international RSS standards.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-gray text-brand-accent">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide">Global Logistics</h4>
                  <p className="text-sm text-gray-500">Fast and reliable shipping to over 30 countries.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Quote Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-12 shadow-2xl"
          >
            {success ? (
              <div className="text-center py-20">
                <h3 className="text-brand-dark text-2xl font-bold mb-4 uppercase tracking-tight">Thank You!</h3>
                <p className="text-gray-600">Your inquiry has been sent successfully. Our team will contact you shortly.</p>
              </div>
            ) : (
              <>
                <h3 className="text-brand-dark text-2xl font-bold mb-6 uppercase tracking-tight">Request Bulk Quote</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Full Name" 
                      className="w-full bg-gray-50 border border-gray-200 p-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors"
                    />
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address" 
                      className="w-full bg-gray-50 border border-gray-200 p-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <input 
                    type="text" 
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Company Name" 
                    className="w-full bg-gray-50 border border-gray-200 p-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors"
                  />
                  <select 
                    name="product"
                    required
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 p-4 text-gray-500 focus:outline-none focus:border-brand-accent transition-colors"
                  >
                    <option value="">Select Product Interested In</option>
                    <option value="RSS 1">RSS 1</option>
                    <option value="RSS 2">RSS 2</option>
                    <option value="Tilex Rubber">Tilex Rubber</option>
                  </select>
                  <textarea 
                    rows="4" 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Order Requirements (Quantity, Destination, etc.)" 
                    className="w-full bg-gray-50 border border-gray-200 p-4 text-brand-dark focus:outline-none focus:border-brand-accent transition-colors"
                  ></textarea>
                  <button 
                    disabled={loading}
                    className="w-full bg-brand-dark text-white py-4 font-bold uppercase tracking-[0.2em] hover:bg-brand-accent hover:text-brand-dark transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Inquiry Now"}
                  </button>
                </form>
              </>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Inquiry;