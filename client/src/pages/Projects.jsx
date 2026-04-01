import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Project1 from '../assets/images/project1.png';
import Project2 from '../assets/images/project2.png';

const Projects = () => {
    const projectsList = [
        { title: "Spark Diamond", cat: "Next-Gen E-Commerce UI for premium jewelry brands.", img: Project1 },
        { title: "Fintech Pro", cat: "Dashboard design for personal finance & crypto management.", img: Project2 },
        { title: "SaaS Power", cat: "All-in-one HR management platform for remote teams.", img: Project1 },
        { title: "Solaris HR", cat: "A comprehensive HR & Payroll solution built with Flutter & Firebase.", img: Project2 },
        { title: "Glow Tech", cat: "An interactive portfolio for a tech-focused creative agency.", img: Project1 },
        { title: "Spark Invitee", cat: "The ultimate digital invitation & event management platform.", img: Project2 },
    ];

    return (
        <div className="pt-24 min-h-screen bg-primary">
            <section className="relative h-[60vh] flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue rounded-full blur-[140px] opacity-[0.06]" />
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-6xl md:text-8xl lg:text-[8vw] font-black italic uppercase tracking-tighter leading-[0.8] mb-8">
                        OUR <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent italic">WORKS.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-400 font-medium uppercase tracking-[0.2em] italic">[ Selected digital experiences that move businesses forward. ]</p>
                </div>
            </section>

            <SectionWrapper title="Selected Projects" id="projects-grid" className="bg-[#0a0f1d]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {projectsList.map((project, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -15 }}
                            className={`group relative overflow-hidden fade-up ${i % 2 !== 0 ? 'md:mt-32' : ''}`}
                        >
                            <div className="aspect-[16/10] bg-white/5 rounded-[40px] overflow-hidden mb-10 transition-transform duration-700 relative">
                                <img 
                                    src={project.img} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-2 opacity-80 group-hover:opacity-100" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary transform translate-y-10 group-hover:translate-y-0 transition-all duration-500 delay-100 shadow-2xl">
                                        <ArrowUpRight size={32} />
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter italic uppercase">{project.title}</h3>
                            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-6 italic leading-relaxed">{project.cat}</p>
                            <div className="h-[1px] w-full bg-white/10 group-hover:bg-accent-blue/50 transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Pagination / CTA */}
            <section className="py-32 flex flex-col items-center justify-center bg-primary border-t border-white/5">
                <h3 className="text-gray-600 font-black text-xl italic uppercase mb-12 tracking-[0.3em]">HAVE A PROJECT IDEA?</h3>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter hover:text-accent-cyan transition-colors"
                >
                     LET'S CHAT <span className="text-accent-blue">NOW.</span>
                </motion.button>
            </section>
        </div>
    );
};

export default Projects;
