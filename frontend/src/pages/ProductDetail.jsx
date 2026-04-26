import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api';

import axios from 'axios';
import {
    ChevronLeft, Info, FileText, Send, Loader2,
    ShieldCheck, Truck, Clock, MessageCircle, Share2
} from 'lucide-react';

const ProductDetail = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [mainImage, setMainImage] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await API.get(`/products/${slug}`);
                setProduct(res.data);
            } catch (err) {
                console.error("Product not found");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [slug]);

    if (loading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-[#f7f8fa]">
                <Loader2 className="animate-spin text-orange-500 mb-4" size={40} />
                <p className="uppercase tracking-[0.2em] text-[10px] font-bold text-gray-400">Fetching Global Specs...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="h-screen flex flex-col items-center justify-center">
                <h2 className="text-xl font-bold uppercase mb-4">SKU Not Found</h2>
                <Link to="/" className="text-orange-600 border-b-2 border-orange-600 pb-1 uppercase text-xs font-black">Back to Marketplace</Link>
            </div>
        );
    }

    // WhatsApp Link Helper
    const whatsappLink = `https://api.whatsapp.com/message/WTUHQDQTIC5UG1?autoload=1&app_absent=0?text=I'm interested in ${product.name} (Grade: ${product.specifications?.grade}). Please share pricing for bulk order.`;

    return (
        <div className="bg-[#f7f8fa] min-h-screen pb-20">
            {/* Breadcrumb Navigation */}
            <nav className="bg-white border-b border-gray-200 py-3 sticky top-0 z-50 shadow-sm">
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 hover:text-orange-600 transition-colors">
                        <ChevronLeft size={14} /> Marketplace
                    </Link>
                    <div className="flex gap-4">
                        <button className="text-gray-400 hover:text-orange-600"><Share2 size={18} /></button>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-4 mt-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">

                        {/* Left: Gallery (5 Cols) */}
                        <div className="lg:col-span-5 p-6 border-r border-gray-50">
                            <div className="sticky top-24">
                                <div className="aspect-square bg-white rounded-lg overflow-hidden mb-4 border border-gray-100">
                                    <AnimatePresence mode="wait">
                                        <motion.img
                                            key={mainImage}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            src={product.images[mainImage] || 'https://via.placeholder.com/800'}
                                            alt={product.name}
                                            className="w-full h-full object-contain"
                                        />
                                    </AnimatePresence>
                                </div>
                                <div className="flex gap-3 overflow-x-auto pb-2">
                                    {product.images.map((img, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setMainImage(i)}
                                            className={`w-20 h-20 rounded border-2 transition-all overflow-hidden flex-shrink-0 ${mainImage === i ? 'border-orange-500 shadow-md' : 'border-gray-100'}`}
                                        >
                                            <img src={img} className="w-full h-full object-cover" alt="thumb" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right: Info & Pricing (7 Cols) */}
                        <div className="lg:col-span-7 p-8 lg:p-10">
                            <div className="mb-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="bg-orange-100 text-orange-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">Verified Supplier</span>
                                    <span className="text-gray-400 text-[11px] font-medium tracking-wide">Category: {product.category}</span>
                                </div>
                                <h1 className="text-3xl font-black text-slate-900 leading-tight mb-4">{product.name}</h1>
                            </div>

                            {/* Alibaba Style Pricing Table */}
                            <div className="bg-slate-50 rounded-lg p-6 mb-8 border border-slate-100">
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    <div>
                                        <p className="text-gray-500 text-[11px] font-bold uppercase mb-1 tracking-wider">Wholesale Price</p>
                                        <p className="text-orange-600 text-2xl font-black">{product.priceRange || "Inquiry Only"}</p>
                                        <p className="text-gray-400 text-[10px]">/ Metric Ton</p>
                                    </div>
                                    <div className="border-l border-slate-200 pl-6">
                                        <p className="text-gray-500 text-[11px] font-bold uppercase mb-1 tracking-wider">Min. Order (MOQ)</p>
                                        <p className="text-slate-800 text-xl font-black">{product.specifications?.moq || "Negotiable"}</p>
                                        <p className="text-gray-400 text-[10px]">Ready to ship</p>
                                    </div>
                                    <div className="border-l border-slate-200 pl-6 hidden md:block">
                                        <p className="text-gray-500 text-[11px] font-bold uppercase mb-1 tracking-wider">Lead Time</p>
                                        <p className="text-slate-800 text-xl font-black">15-20 Days</p>
                                        <p className="text-gray-400 text-[10px]">Global delivery</p>
                                    </div>
                                </div>
                            </div>

                            {/* B2B Services Tags */}
                            <div className="grid grid-cols-3 gap-4 mb-10 text-[11px] font-bold uppercase text-slate-500 tracking-tighter">
                                <div className="flex items-center gap-2"><ShieldCheck className="text-green-500" size={16} /> Quality Control</div>
                                <div className="flex items-center gap-2"><Truck className="text-blue-500" size={16} /> Custom Shipping</div>
                                <div className="flex items-center gap-2"><Clock className="text-orange-500" size={16} /> On-time Delivery</div>
                            </div>

                            {/* Core Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <button
                                    onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                                    className="flex-[2] bg-slate-900 text-white py-5 rounded-lg font-black uppercase tracking-widest hover:bg-orange-600 transition-all flex items-center justify-center gap-3 shadow-lg"
                                >
                                    <Send size={18} /> Request Bulk Quote
                                </button>
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 bg-green-500 text-white py-5 rounded-lg font-black uppercase tracking-widest hover:bg-green-600 transition-all flex items-center justify-center gap-3 shadow-lg"
                                >
                                    <MessageCircle size={18} /> Chat
                                </a>
                            </div>

                            {/* Specifications Grid */}
                            <div className="border-t border-gray-100 pt-8">
                                <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6 flex items-center gap-2">
                                    <FileText size={16} className="text-orange-500" /> Technical Data
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                    {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                                        <div key={key} className="flex justify-between items-center py-2 border-b border-gray-50">
                                            <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">{key}</span>
                                            <span className="text-slate-800 font-bold text-xs">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Detailed Description Section */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-black uppercase mb-6 border-b-2 border-orange-500 inline-block">Product Overview</h3>
                            <div className="prose prose-slate max-w-none text-slate-600 leading-loose">
                                <p className="text-lg font-medium text-slate-800 mb-4">{product.shortDescription}</p>
                                <p>{product.fullDescription}</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-sm font-black uppercase mb-6 flex items-center gap-2">
                                <ShieldCheck size={18} className="text-orange-500" /> Supply Capability
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                                    <span className="text-gray-400">Production Capacity</span>
                                    <span className="font-bold">5000 MT / Month</span>
                                </div>
                                <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                                    <span className="text-gray-400">Port of Loading</span>
                                    <span className="font-bold">Chittagong Port</span>
                                </div>
                                <div className="flex justify-between text-xs border-b border-gray-50 pb-2">
                                    <span className="text-gray-400">Certificates</span>
                                    <span className="font-bold uppercase">SGS, ISO 9001</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;