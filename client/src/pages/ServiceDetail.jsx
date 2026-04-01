import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Monitor, Smartphone, Globe, Shield, Zap, Heart } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ServiceDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchService = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/services/${id}`);
                setService(res.data);
            } catch (error) {
                console.error("Error fetching service:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchService();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-primary flex items-center justify-center">
                <div className="text-accent-gold font-black italic uppercase tracking-widest animate-pulse">Loading Service Details...</div>
            </div>
        );
    }

    if (!service) {
        return (
            <div className="min-h-screen bg-primary flex items-center justify-center flex-col gap-6">
                <h2 className="text-white text-3xl font-black uppercase italic">Service Not Found</h2>
                <button onClick={() => navigate('/')} className="text-accent-gold flex items-center gap-2 uppercase tracking-widest font-bold">
                    <ArrowLeft size={20} /> Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="bg-primary min-h-screen selection:bg-accent-gold selection:text-primary">
            <Navbar />
            
            {/* HERO HERO SECTION */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src={service.bannerImage || service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover opacity-10 blur-xl scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter text-white mb-6">
                            {service.title}
                        </h1>
                        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full" />
                    </motion.div>
                </div>
            </section>

            {/* MAIN CONTENT SECTION */}
            <section className="pb-24">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        {/* FEATURE IMAGE */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative mb-20 rounded-[40px] overflow-hidden border border-white/10 shadow-2xl group"
                        >
                            <img 
                                src={service.bannerImage || service.image} 
                                alt={service.title} 
                                className="w-full aspect-[21/9] object-cover transition-transform duration-[3s] group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
                            {/* DESCRIPTION */}
                            <motion.div 
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="space-y-8"
                            >
                                <div className="prose prose-invert max-w-none">
                                    <div 
                                        className="text-white/80 text-lg md:text-xl leading-relaxed font-medium italic space-y-6 detail-content"
                                        dangerouslySetInnerHTML={{ __html: service.description }}
                                    />
                                </div>

                                {/* ICON HIGHLIGHTS (STATIC FOR AESTHETICS) */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/5">
                                    {[
                                        { icon: Monitor, label: "Scalable" },
                                        { icon: Shield, label: "Secure" },
                                        { icon: Zap, label: "Fast" },
                                        { icon: Globe, label: "Global" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col items-center gap-3 p-6 bg-bg-dark/40 rounded-3xl border border-white/5 hover:border-accent-gold/20 transition-all">
                                            <item.icon className="text-accent-gold" size={24} />
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="py-24 bg-bg-deep border-y border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 blur-[120px] rounded-full" />
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-8">
                        Ready to Transform Your <span className="text-accent-gold">Business?</span>
                    </h2>
                    <button 
                        onClick={() => navigate('/#contact')}
                        className="bg-accent-gold text-primary px-12 py-5 rounded-full font-black italic uppercase tracking-[0.2em] text-xs hover:scale-105 transition-all shadow-[0_0_40px_rgba(212,175,55,0.1)]"
                    >
                        Get Started Now
                    </button>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetail;
