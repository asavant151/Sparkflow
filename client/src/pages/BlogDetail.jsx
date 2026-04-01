import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Clock, MessageSquare, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BlogDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/blogs/${id}`);
                setBlog(res.data);
            } catch (error) {
                console.error("Error fetching blog:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBlog();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-primary flex items-center justify-center">
                <div className="text-accent-gold font-black italic uppercase tracking-widest animate-pulse">Loading Story...</div>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="min-h-screen bg-primary flex items-center justify-center flex-col gap-6">
                <h2 className="text-white text-3xl font-black uppercase italic tracking-tighter">Blog Post Not Found</h2>
                <button onClick={() => navigate('/blogs')} className="bg-accent-gold text-primary px-8 py-3 rounded-full font-black italic uppercase tracking-widest text-[10px] flex items-center gap-2">
                    <ArrowLeft size={14} /> Back to Blogs
                </button>
            </div>
        );
    }

    return (
        <div className="bg-primary min-h-screen selection:bg-accent-gold selection:text-primary">
            <Navbar />
            
            {/* BLOG HERO */}
            <section className="relative pt-40 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover opacity-10 blur-3xl scale-125" />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary" />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-wrap justify-center items-center gap-6 mb-8"
                        >
                            <span className="flex items-center gap-2 text-accent-gold font-black italic uppercase tracking-widest text-[10px] bg-bg-dark/50 px-4 py-2 rounded-full border border-white/5">
                                <Calendar size={12} /> {new Date(blog.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                            <span className="flex items-center gap-2 text-accent-gold font-black italic uppercase tracking-widest text-[10px] bg-bg-dark/50 px-4 py-2 rounded-full border border-white/5">
                                <User size={12} /> {blog.author}
                            </span>
                        </motion.div>

                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter text-white leading-[0.95] mb-10"
                        >
                            {blog.title}
                        </motion.h1>
                    </div>
                </div>
            </section>

            {/* ARTILCE CONTENT */}
            <section className="pb-24">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative mb-16 rounded-[40px] overflow-hidden border border-white/10 shadow-2xl"
                        >
                            <img src={blog.image} alt={blog.title} className="w-full aspect-video object-cover" />
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            {/* SOCIAL SHARE */}
                            <div className="lg:col-span-1 border-r border-white/5 lg:pr-8 hidden lg:block">
                                <div className="sticky top-32 flex flex-col items-center gap-6">
                                    <span className="text-[8px] font-black uppercase italic tracking-widest text-white/30 [writing-mode:vertical-lr]">SHARE STORY</span>
                                    <div className="w-[1px] h-12 bg-white/10" />
                                    <button className="text-white/40 hover:text-accent-gold transition-colors"><Facebook size={20} /></button>
                                    <button className="text-white/40 hover:text-accent-gold transition-colors"><Twitter size={20} /></button>
                                    <button className="text-white/40 hover:text-accent-gold transition-colors"><Linkedin size={20} /></button>
                                </div>
                            </div>

                            {/* TEXT */}
                            <div className="lg:col-span-11 lg:pl-4">
                                <div 
                                    className="prose prose-invert max-w-none text-white/70 text-lg md:text-xl leading-relaxed italic space-y-8 blog-detail-content"
                                    dangerouslySetInnerHTML={{ __html: blog.content }}
                                />

                                <div className="mt-20 pt-12 border-t border-white/5 flex flex-wrap justify-between items-center gap-8">
                                    <button 
                                        onClick={() => navigate('/blogs')}
                                        className="bg-bg-dark text-white px-8 py-4 rounded-xl border border-white/10 font-black italic uppercase tracking-widest text-[10px] hover:bg-accent-gold hover:text-primary transition-all flex items-center gap-3"
                                    >
                                        <ArrowLeft size={14} /> Other Stories
                                    </button>

                                    <div className="flex items-center gap-4">
                                        <span className="text-white/30 text-[10px] font-black uppercase italic tracking-widest">Tags:</span>
                                        <div className="flex gap-2">
                                            <span className="text-[10px] font-black uppercase italic tracking-widest text-accent-gold bg-accent-gold/5 px-3 py-1 rounded-md border border-accent-gold/20">Technology</span>
                                            <span className="text-[10px] font-black uppercase italic tracking-widest text-accent-gold bg-accent-gold/5 px-3 py-1 rounded-md border border-accent-gold/20">Innovation</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogDetail;
