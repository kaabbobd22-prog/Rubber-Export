import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Package, MessageSquare, LogOut, Plus, Trash2, 
  BarChart3, Users, CheckCircle, Clock, FileText, AlertCircle 
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [inquiries, setInquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Updated State to match Alibaba-style Product Details
  const [newProduct, setNewProduct] = useState({
    name: '', 
    category: '', 
    priceRange: '', 
    grade: '', 
    moq: '', 
    image: '', 
    shortDescription: '',
    fullDescription: ''
  });

  useEffect(() => {
    fetchInquiries();
    fetchProducts();
  }, []);

  const fetchInquiries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/inquiries');
      setInquiries(res.data.data || []);
    } catch (err) { console.error("Inquiry fetch error"); }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      const data = res.data.data || res.data;
      if (Array.isArray(data)) setProducts(data);
    } catch (err) { console.error("Product fetch error"); }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await axios.delete(`http://localhost:5000/api/products/${id}`);
        if (res.data.success) {
          alert("Product Deleted!");
          fetchProducts();
        }
      } catch (err) {
        alert("Delete failed: " + (err.response?.data?.message || "Unknown error"));
      }
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const slug = newProduct.name.toLowerCase().replace(/ /g, '-');
      const productData = {
        ...newProduct,
        slug,
        specifications: {
          grade: newProduct.grade,
          moq: newProduct.moq,
          availability: "In Stock"
        },
        images: [newProduct.image]
      };
      
      const res = await axios.post('http://localhost:5000/api/products', productData);
      if (res.data.success) {
        alert("Product Published Successfully!");
        setNewProduct({ name: '', category: '', priceRange: '', grade: '', moq: '', image: '', shortDescription: '', fullDescription: '' });
        fetchProducts();
        setActiveTab('products');
      }
    } catch (err) {
      alert("Error adding product. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F4F4F5] font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-brand-dark text-white p-8 hidden md:flex flex-col border-r border-slate-800">
        <div className="text-2xl font-black mb-12 tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center text-brand-dark italic">R</div>
          RUBBER<span className="text-brand-accent italic font-light">PRO</span>
        </div>
        
        <nav className="space-y-1 flex-1">
          <SidebarLink icon={<BarChart3 size={18}/>} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarLink icon={<MessageSquare size={18}/>} label="Buyer Inquiries" active={activeTab === 'inquiries'} onClick={() => setActiveTab('inquiries')} />
          <SidebarLink icon={<Package size={18}/>} label="Product Catalog" active={activeTab === 'products'} onClick={() => setActiveTab('products')} />
          <SidebarLink icon={<Plus size={18}/>} label="Add New Grade" active={activeTab === 'add-product'} onClick={() => setActiveTab('add-product')} />
        </nav>

        <div className="pt-8 border-t border-slate-800">
          <button className="flex items-center gap-3 text-slate-500 hover:text-white transition-all uppercase text-[10px] font-black tracking-widest group">
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10 pb-8 border-b border-slate-200">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900">{activeTab.replace('-', ' ')}</h2>
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest mt-1">Industrial Export Management System</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-full shadow-sm border border-slate-100">
             <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center font-black text-brand-dark">I</div>
             <div className="text-left leading-none">
                <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">M. Irfanul Islam</p>
                <p className="text-[10px] text-brand-accent font-bold uppercase mt-1 tracking-widest">Admin</p>
             </div>
          </div>
        </header>

        {/* --- Tab Content: Overview --- */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard icon={<MessageSquare className="text-brand-accent"/>} label="Total Inquiries" value={inquiries.length} sub="Real-time buyer data" />
              <StatCard icon={<Package className="text-brand-accent"/>} label="Verified Products" value={products.length} sub="Listed in marketplace" />
              <StatCard icon={<CheckCircle className="text-green-500"/>} label="System Status" value="Online" sub="DB Connected" />
            </div>
            
            <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-lg">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                 <Clock size={16} className="text-brand-accent"/> Recent Activities
               </h3>
               <div className="space-y-4">
                  {inquiries.slice(0, 5).length > 0 ? inquiries.slice(0, 5).map((iq, i) => (
                    <div key={i} className="flex items-center gap-6 p-4 bg-slate-50 border border-slate-100 rounded-md hover:border-brand-accent transition-colors group">
                       <div className="w-2 h-2 bg-brand-accent rounded-full group-hover:scale-150 transition-transform"></div>
                       <div className="flex-1">
                          <p className="text-xs text-slate-600 font-medium tracking-tight">New Inquiry from <span className="text-slate-900 font-black uppercase">{iq.companyName}</span></p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{iq.product} grade requested.</p>
                       </div>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(iq.createdAt).toLocaleDateString()}</p>
                    </div>
                  )) : (
                    <p className="text-xs text-slate-400 italic">No recent activity found.</p>
                  )}
               </div>
            </div>
          </div>
        )}

        {/* --- Tab Content: Inquiries --- */}
        {activeTab === 'inquiries' && (
          <div className="bg-white border border-slate-100 shadow-xl rounded-xl overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-black">
                <tr>
                  <th className="p-6">Buyer Identity</th>
                  <th className="p-6">Product Interest</th>
                  <th className="p-6">Timestamp</th>
                  <th className="p-6">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {inquiries.map((iq) => (
                  <tr key={iq._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-6">
                       <p className="font-black text-slate-900 text-sm uppercase tracking-tighter">{iq.fullName}</p>
                       <p className="text-slate-400 font-medium">{iq.companyName} | {iq.email}</p>
                    </td>
                    <td className="p-6">
                       <span className="bg-slate-100 px-4 py-1 font-black text-slate-700 rounded-full tracking-widest uppercase text-[10px] border border-slate-200">{iq.product}</span>
                    </td>
                    <td className="p-6 text-slate-400 font-bold">{new Date(iq.createdAt).toLocaleString()}</td>
                    <td className="p-6">
                       <div className="flex items-center gap-1.5 text-green-600 font-black uppercase tracking-tighter italic">
                          <CheckCircle size={14}/> Verified
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- Tab Content: Add Product (UPGRADED) --- */}
        {activeTab === 'add-product' && (
          <div className="max-w-4xl mx-auto bg-white p-12 shadow-2xl rounded-2xl animate-in zoom-in-95 duration-500">
            <div className="mb-10 text-center">
               <h3 className="text-2xl font-black uppercase tracking-tighter">Publish New Export Grade</h3>
               <p className="text-slate-400 text-xs uppercase tracking-widest mt-1">Ensure all technical data is accurate for international buyers.</p>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-10">
              <div className="grid grid-cols-2 gap-10">
                <FormGroup label="Grade Name" value={newProduct.name} onChange={(val) => setNewProduct({...newProduct, name: val})} placeholder="e.g. RSS 1 Premium" />
                <FormGroup label="Market Category" value={newProduct.category} onChange={(val) => setNewProduct({...newProduct, category: val})} placeholder="e.g. Natural Rubber" />
              </div>
              <div className="grid grid-cols-2 gap-10">
                <FormGroup label="Wholesale Price Range" value={newProduct.priceRange} onChange={(val) => setNewProduct({...newProduct, priceRange: val})} placeholder="$1400 - $1600" />
                <FormGroup label="Standard Specification" value={newProduct.grade} onChange={(val) => setNewProduct({...newProduct, grade: val})} placeholder="RSS 1" />
              </div>
              <div className="grid grid-cols-2 gap-10">
                <FormGroup label="Thumbnail Link" value={newProduct.image} onChange={(val) => setNewProduct({...newProduct, image: val})} placeholder="https://..." />
                <FormGroup label="Bulk MOQ" value={newProduct.moq} onChange={(val) => setNewProduct({...newProduct, moq: val})} placeholder="20 Metric Tons" />
              </div>
              
              <div className="space-y-2">
                 <label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em]">Short Highlighting Tagline</label>
                 <input 
                   required
                   className="w-full bg-slate-50 border-b-2 border-slate-100 p-4 focus:border-brand-accent outline-none font-medium text-slate-900" 
                   value={newProduct.shortDescription}
                   onChange={(e) => setNewProduct({...newProduct, shortDescription: e.target.value})}
                   placeholder="e.g. Purest form of RSS Grade rubber with minimal moisture."
                 />
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em]">Detailed Export Description</label>
                 <textarea 
                   rows="5"
                   className="w-full bg-slate-50 border-2 border-slate-100 p-6 focus:border-brand-accent outline-none font-medium text-slate-900 rounded-xl"
                   value={newProduct.fullDescription}
                   onChange={(e) => setNewProduct({...newProduct, fullDescription: e.target.value})}
                   placeholder="Enter detailed technical specs, use cases, and packaging info..."
                 />
              </div>

              <button 
                disabled={loading}
                className="w-full bg-slate-900 text-white py-6 rounded-xl font-black uppercase tracking-[0.4em] hover:bg-brand-accent hover:text-brand-dark transition-all shadow-xl disabled:opacity-50"
              >
                {loading ? "Processing Data..." : "Confirm & Publish Grade"}
              </button>
            </form>
          </div>
        )}

        {/* --- Tab Content: Product Inventory --- */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-top-4 duration-500">
            {products.map((p) => (
              <div key={p._id} className="bg-white p-6 border border-slate-100 shadow-sm rounded-xl flex items-center gap-8 group hover:shadow-xl transition-shadow">
                <div className="w-24 h-24 rounded-lg overflow-hidden border border-slate-100">
                   <img src={p.images?.[0] || p.image} alt="thumb" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-slate-900 uppercase tracking-tighter text-lg leading-tight">{p.name}</h4>
                  <p className="text-[10px] text-slate-400 uppercase font-black mt-1 tracking-widest">{p.category}</p>
                  <p className="text-xs text-brand-accent mt-3 font-black bg-brand-dark px-2 py-1 inline-block rounded-sm">{p.priceRange}</p>
                </div>
                <button 
                  onClick={() => handleDeleteProduct(p._id)}
                  className="p-4 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-2xl shadow-sm"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

// --- Helper Components ---
const SidebarLink = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick} 
    className={`flex items-center gap-4 w-full p-5 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-xl ${active ? 'bg-brand-accent text-brand-dark shadow-lg shadow-brand-accent/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
  >
    {icon} {label}
  </button>
);

const StatCard = ({ icon, label, value, sub }) => (
  <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-2xl group hover:border-brand-accent transition-colors">
     <div className="flex justify-between items-start mb-6">
        <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-brand-accent/10 transition-colors">{icon}</div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
     </div>
     <p className="text-5xl font-black text-slate-900 tracking-tighter">{value}</p>
     <p className="text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-widest">{sub}</p>
  </div>
);

const FormGroup = ({ label, value, onChange, placeholder }) => (
  <div className="space-y-3">
    <label className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] ml-1">{label}</label>
    <input 
      required 
      type="text" 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      placeholder={placeholder}
      className="w-full bg-slate-50 border-b-2 border-slate-100 py-4 px-4 focus:border-brand-accent outline-none transition-all placeholder:text-slate-200 font-bold text-slate-900" 
    />
  </div>
);

export default AdminDashboard;