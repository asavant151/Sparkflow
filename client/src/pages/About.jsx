import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-primary">
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue rounded-full blur-[120px] opacity-[0.05]" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
            <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-black italic uppercase tracking-tighter leading-[0.8] mb-12">
               OUR <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent italic">DNA.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-400 font-medium leading-relaxed italic uppercase tracking-widest">[ We don't just build websites, we craft digital legacies for world-class brands that dare to be different. ]</p>
        </div>
      </section>

      <SectionWrapper title="The Story" id="story" className="bg-[#0a0f1d]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="fade-up">
                <h2 className="text-4xl md:text-6xl font-black mb-8 italic uppercase leading-none">ROOTED IN <br /> SURAT, SCALED <br /> FOR THE WORLD.</h2>
                <p className="text-gray-400 text-lg leading-loose font-medium">
                    Sparkflows was founded on a simple principle: digital excellence shouldn't be a luxury, it should be the standard. From our studio in Surat, we've helped hundreds of businesses transform their online presence through award-winning design and robust engineering. 
                    <br /><br />
                    We believe in the power of storytelling through code. Every project we take on is a new chapter in a brand's history, and we're here to make sure it's a bestseller.
                </p>
            </div>
            <div className="relative fade-up delay-200 mt-10 md:mt-0">
                <div className="aspect-square bg-white shadow-2xl rounded-3xl overflow-hidden glass border border-white/5 relative">
                   <div className="absolute inset-0 bg-accent-blue opacity-10 animate-pulse" />
                   <div className="flex items-center justify-center h-full text-7xl md:text-8xl font-black italic text-white/5 tracking-tighter">SPARK.</div>
                </div>
                <div className="absolute -bottom-4 right-0 md:-bottom-8 md:-right-8 w-32 h-32 md:w-48 md:h-48 bg-accent-cyan rounded-2xl flex items-center justify-center p-6 md:p-8 rotate-12 shadow-2xl">
                    <p className="text-primary font-black text-center text-xs md:text-sm leading-tight italic uppercase">Award Winning Design Agency 2026</p>
                </div>
            </div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Our Core Values" className="bg-primary">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
                { title: "INNOVATION", desc: "Pushing boundaries with cutting-edge tech and experimental design." },
                { title: "RELIABILITY", desc: "Building robust, scalable solutions that stand the test of time." },
                { title: "EMPATHY", desc: "Designing for people, not just for pixels. User-first always." },
            ].map((v, i) => (
                <div key={i} className="fade-up">
                    <h3 className="text-accent-blue font-black text-2xl mb-4 italic uppercase tracking-widest">{v.title}</h3>
                    <p className="text-gray-400 font-medium leading-relaxed text-sm">{v.desc}</p>
                </div>
            ))}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default About;
