import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, User, Search, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionWrapper from '../components/SectionWrapper';
import MagneticButton from '../components/MagneticButton';

const Blogs = () => {
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/blogs');
                setBlogs(res.data);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
        window.scrollTo(0, 0);
    }, []);

    const NoData = () => (
        <div className="w-full py-40 text-center bg-bg-dark/20 rounded-[40px] border border-white/5">
            <h3 className="text-white/20 font-black italic uppercase tracking-[0.5em] text-sm">No Stories Found</h3>
        </div>
    );

    return (
        <div className="bg-primary min-h-screen">
            <Navbar />
            
            {/* HERO SECTION */}
            <section className="relative pt-40 pb-20 overflow-hidden border-b border-white/5 bg-bg-deep">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 blur-[120px] rounded-full" />
                <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <span className="inline-block text-accent-gold font-black italic uppercase tracking-[0.3em] text-[10px] mb-6">Our Perspective</span>
                        <h1 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter text-white leading-none mb-10 max-w-4xl">
                            Insights & <span className="text-accent-gold">Innovation</span>
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* BLOGS GRID */}
            <SectionWrapper title="Latest Feed" id="blog-feed" className="bg-primary pt-24 pb-32 h-auto">
                {loading ? (
                    <div className="py-40 text-center w-full">
                        <div className="text-accent-gold font-black italic uppercase tracking-widest animate-pulse">Fetching Feed...</div>
                    </div>
                ) : blogs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((post, i) => (
                            <motion.div 
                                key={post._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-bg-dark/40 backdrop-blur-xl rounded-[40px] overflow-hidden border border-white/5 transition-all duration-500 group flex flex-col h-full"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                                    <div className="absolute top-6 left-6">
                                        <div className="bg-accent-gold text-primary font-black italic uppercase text-[8px] tracking-[0.2em] px-4 py-2 rounded-full shadow-2xl">
                                            New Story
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 md:p-10 flex flex-col flex-1">
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="flex items-center text-white/30 font-black italic uppercase text-[8px] tracking-[0.2em]">
                                            <Calendar size={12} className="mr-2 text-accent-gold" /> {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </div>
                                        <div className="flex items-center text-white/30 font-black italic uppercase text-[8px] tracking-[0.2em]">
                                            <User size={12} className="mr-2 text-accent-gold" /> {post.author}
                                        </div>
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tight mb-6 leading-tight group-hover:text-accent-gold transition-colors text-white line-clamp-2">{post.title}</h3>
                                    <div className="text-gray-400 text-sm line-clamp-3 mb-10 font-medium leading-relaxed italic" dangerouslySetInnerHTML={{ __html: post.content }} />
                                    <button 
                                        onClick={() => navigate(`/blog/${post._id}`)}
                                        className="text-white hover:text-accent-gold font-black italic uppercase tracking-[0.3em] text-[10px] flex items-center transition-all mt-auto group-hover:translate-x-3 duration-500"
                                    >
                                        Read Full Story <ArrowUpRight size={14} className="ml-2 group-hover:rotate-45 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : <NoData />}
            </SectionWrapper>
        </div>
    );
};

export default Blogs;
