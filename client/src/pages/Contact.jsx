import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone, ArrowRight } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const Contact = () => {
    return (
        <div className="pt-24 min-h-screen bg-primary">
            <section className="relative h-[60vh] flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue rounded-full blur-[140px] opacity-[0.05]" />
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-6xl md:text-8xl lg:text-[8vw] font-black italic uppercase tracking-tighter leading-[0.8] mb-8">
                        GET IN <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent italic">TOUCH.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-400 font-medium uppercase tracking-[0.2em] italic">[ We're ready to bring your digital vision to life. ]</p>
                </div>
            </section>

            <SectionWrapper title="Work with Us" id="contact-form" className="bg-[#0a0f1d]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
                    {/* Information */}
                    <div className="space-y-12 fade-up">
                        <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-none tracking-tighter">LET'S START <br /> SOMETHING <br /> <span className="text-accent-blue">LEGENDARY.</span></h2>
                        
                        <div className="space-y-10">
                            <div className="flex items-start space-x-6">
                                <div className="w-12 h-12 bg-accent-blue/10 rounded-full flex items-center justify-center text-accent-blue">
                                    <Mail size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold italic">Email Us</h4>
                                    <p className="text-xl font-bold hover:text-accent-cyan transition-colors">hello@sparkflows.in</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-12 h-12 bg-accent-blue/10 rounded-full flex items-center justify-center text-accent-blue">
                                    <Phone size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold italic">Call Us</h4>
                                    <p className="text-xl font-bold hover:text-accent-cyan transition-colors">+91 910 405 5064</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-12 h-12 bg-accent-blue/10 rounded-full flex items-center justify-center text-accent-blue">
                                    <MapPin size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold italic">Address</h4>
                                    <p className="text-xl font-bold">Surat, Gujarat, India.</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-12 border-t border-white/5 flex flex-wrap gap-x-8 gap-y-4 text-xs font-black uppercase tracking-widest italic opacity-40">
                             <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                             <a href="#" className="hover:text-white transition-colors">Twitter</a>
                             <a href="#" className="hover:text-white transition-colors">Instagram</a>
                             <a href="#" className="hover:text-white transition-colors">Github</a>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="glass p-12 md:p-20 rounded-[40px] border border-white/5 relative overflow-hidden fade-up delay-200">
                        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 text-accent-blue">
                            <Send size={100} />
                        </div>
                        
                        <form className="space-y-10 relative z-10">
                            <div className="group relative">
                                <input type="text" placeholder=" " className="peer w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-accent-blue transition-all font-bold text-xl uppercase italic tracking-tighter" />
                                <label className="absolute top-4 left-0 text-gray-600 font-black uppercase italic tracking-widest text-xs pointer-events-none transition-all group-focus-within:-top-2 group-focus-within:text-accent-blue peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-accent-blue">Full Name</label>
                            </div>

                            <div className="group relative">
                                <input type="email" placeholder=" " className="peer w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-accent-blue transition-all font-bold text-xl uppercase italic tracking-tighter" />
                                <label className="absolute top-4 left-0 text-gray-600 font-black uppercase italic tracking-widest text-xs pointer-events-none transition-all group-focus-within:-top-2 group-focus-within:text-accent-blue peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-accent-blue">Email Address</label>
                            </div>

                            <div className="group relative">
                                <input type="text" placeholder=" " className="peer w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-accent-blue transition-all font-bold text-xl uppercase italic tracking-tighter" />
                                <label className="absolute top-4 left-0 text-gray-600 font-black uppercase italic tracking-widest text-xs pointer-events-none transition-all group-focus-within:-top-2 group-focus-within:text-accent-blue peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-accent-blue">Subject</label>
                            </div>

                            <div className="group relative">
                                <textarea rows="4" placeholder=" " className="peer w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-accent-blue transition-all font-bold text-xl uppercase italic tracking-tighter resize-none" />
                                <label className="absolute top-4 left-0 text-gray-600 font-black uppercase italic tracking-widest text-xs pointer-events-none transition-all group-focus-within:-top-2 group-focus-within:text-accent-blue peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-accent-blue">Message</label>
                            </div>

                            <div className="pt-2">
                                <MagneticButton className="w-full">
                                    <button className="w-full h-16 bg-white text-primary rounded-full font-black uppercase italic tracking-tighter text-xl hover:bg-accent-blue hover:text-white transition-all flex items-center justify-center group">
                                        SEND MESSAGE <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </MagneticButton>
                            </div>
                        </form>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Contact;
