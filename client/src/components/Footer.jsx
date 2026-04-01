import React from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';
import footerLogo from '../assets/images/footer_logo.png'

const Footer = () => {
    return (
        <footer className="bg-bg-deep py-10 px-6 border-t border-white/5">
            <div className="container mx-auto text-center">
                <div className="flex flex-col items-center">
                    <div className="flex items-center space-x-3 mb-8">
                        {/* Logo Mark */}
                        <img src={footerLogo} alt="Footer Logo" className="w-full h-full object-cover" />
                    </div>
                    
                    <p className="text-gray-400 text-lg md:text-xl font-medium max-w-4xl leading-relaxed italic mb-10">
                        "We empower businesses with cutting-edge IT solutions, cloud technologies, and data-driven innovations. 
                        From custom software development to scalable enterprise systems, we help you transform digitally and stay ahead."
                    </p>

                    <div className="flex items-center space-x-8 mb-16">
                        <a href="https://www.facebook.com/profile.php?id=61569321417535&mibextid=wwXIfr&mibextid=wwXIfr" className="w-12 h-12 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-accent-gold hover:text-primary hover:border-accent-gold transition-all duration-300">
                            <Facebook size={20} />
                        </a>
                        <a href="https://www.instagram.com/sparkflows.in?igsh=MWtlbnh4cHBiaHA0cA%3D%3D&utm_source=qr" className="w-12 h-12 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-accent-gold hover:text-primary hover:border-accent-gold transition-all duration-300">
                            <Instagram size={20} />
                        </a>
                        <a href="https://www.linkedin.com/company/sparkflows-infotech/" className="w-12 h-12 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-accent-gold hover:text-primary hover:border-accent-gold transition-all duration-300">
                            <Linkedin size={20} />
                        </a>
                    </div>

                    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />
                    
                    <p className="text-gray-500 text-sm font-bold uppercase tracking-[0.2em]">
                        Copyright © {new Date().getFullYear()} Sparkflows. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
