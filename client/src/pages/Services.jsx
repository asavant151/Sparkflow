import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, ShoppingBag, BarChart, Palette, Globe } from 'lucide-react';

const Services = () => {
    const servicesList = [
        { title: "Software Dev", icon: <Monitor />, desc: "From custom enterprise software to cloud-native applications, we build robust and scalable systems that solve complex business challenges." },
        { title: "App Dev", icon: <Smartphone />, desc: "We create high-performance mobile applications for Android and iOS using Flutter, React Native, and native technologies for a seamless user experience." },
        { title: "E-commerce", icon: <ShoppingBag />, desc: "Boost your sales with our custom e-commerce solutions. We build secure, user-friendly online stores that convert browsers into buyers." },
        { title: "Digital Marketing", icon: <BarChart />, desc: "Grow your online presence with data-driven marketing strategies, SEO, SEM, and performance marketing that delivers real ROI." },
        { title: "Graphic Design", icon: <Palette />, desc: "Our creative team crafts stunning visual identities, logos, and branding elements that resonate with your audience and leave a lasting impression." },
        { title: "UI/UX Design", icon: <Globe />, desc: "We design user-centric digital products that are as functional as they are beautiful. Our design process is rooted in deep user research and testing." },
    ];

    return (
        <div className="pt-24 min-h-screen bg-primary">
            <section className="relative h-[60vh] flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan rounded-full blur-[140px] opacity-[0.04]" />
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-6xl md:text-8xl lg:text-[8vw] font-black italic uppercase tracking-tighter leading-[0.8] mb-8">
                        OUR <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent italic">SOLUTIONS.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-500 font-bold uppercase tracking-widest">[ Powering businesses through advanced IT & design solutions. ]</p>
                </div>
            </section>

            <SectionWrapper title="Comprehensive Expertise" id="services-grid" className="bg-[#0a0f1d]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {servicesList.map((service, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-white/5 p-12 rounded-[40px] group border border-white/5 hover:border-accent-blue/40 transition-all duration-700 relative overflow-hidden fade-up hover:shadow-2xl hover:shadow-accent-blue/10"
                        >
                             <div className="absolute top-0 right-0 p-8 text-6xl font-black text-white/5 italic">0{i+1}</div>
                            <div className="w-20 h-20 bg-accent-blue/10 rounded-3xl mb-10 flex items-center justify-center text-accent-cyan group-hover:bg-accent-blue group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                                {service.icon}
                            </div>
                            <h3 className="text-3xl font-black mb-6 tracking-tight uppercase italic">{service.title}</h3>
                            <p className="text-gray-400 font-medium leading-loose line-clamp-3 group-hover:line-clamp-none transition-all duration-500">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </SectionWrapper>

            <SectionWrapper title="Our Tech Stack" className="bg-primary">
                <div className="flex flex-wrap justify-center gap-12 text-gray-600 font-black text-2xl italic opacity-50">
                    {["React.js", "Vite", "Node.js", "Python", "AWS", "Flutter", "Tailwind CSS", "GSAP"].map((tech) => (
                        <span key={tech} className="hover:text-white transition-colors cursor-default select-none fade-up">{tech}</span>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Services;
