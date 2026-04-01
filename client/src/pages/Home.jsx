import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor, Smartphone, ShoppingBag, BarChart, Palette, Globe, Mail, Phone, MapPin, Star, Quote, Calendar, MessageSquare } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import MagneticButton from '../components/MagneticButton';
import HeroBg from '../assets/images/it-hero-bg.png';
import AboutImg from '../assets/images/about-IMG.png';
import MissionImg from '../assets/images/mission1.png';
import VisionImg from '../assets/images/mission2.png';
import GoalImg from '../assets/images/mission3.png';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

gsap.registerPlugin(ScrollTrigger);

import axios from 'axios';

const Home = () => {
    const heroTextRef = useRef(null);
    const navigate = useNavigate();

    const [heroData, setHeroData] = React.useState([]);
    const [services, setServices] = React.useState([]);
    const [portfolio, setPortfolio] = React.useState([]);
    const [testimonials, setTestimonials] = React.useState([]);
    const [blogPosts, setBlogPosts] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [heroRes, servicesRes, portfolioRes, testimonialsRes, blogsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/hero'),
                    axios.get('http://localhost:5000/api/services'),
                    axios.get('http://localhost:5000/api/portfolio'),
                    axios.get('http://localhost:5000/api/testimonials'),
                    axios.get('http://localhost:5000/api/blogs')
                ]);

                setHeroData(heroRes.data);
                setServices(servicesRes.data);
                setPortfolio(portfolioRes.data);
                setTestimonials(testimonialsRes.data);
                setBlogPosts(blogsRes.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const NoData = ({ title }) => (
        <div className="w-full py-20 text-center bg-bg-dark/20 rounded-[30px] border border-white/5">
            <h3 className="text-white/20 font-black italic uppercase tracking-widest text-sm">No {title} Found</h3>
        </div>
    );

    return (
        <div className="overflow-x-hidden">
            {/* HERO SECTION */}
            <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary z-50">
                        <div className="text-accent-gold font-black italic uppercase tracking-widest animate-pulse">Sparkflow Loading...</div>
                    </div>
                ) : heroData.length > 0 ? (
                    <Swiper
                        modules={[Autoplay, Navigation]}
                        slidesPerView={1}
                        autoplay={{ delay: 7000 }}
                        loop={true}
                        className="w-full h-full"
                    >
                        {heroData.map((hero, index) => (
                            <SwiperSlide key={hero._id}>
                                <div className="relative w-full h-full flex items-center justify-center pt-32 pb-20">
                                    <div className="absolute inset-0 z-0">
                                        <img src={hero.backgroundImage || HeroBg} alt={hero.mainTitle} className="w-full h-full object-cover opacity-50" />
                                    </div>

                                    <div className="container mx-auto px-6 relative z-10 text-left py-12">
                                        <div className="max-w-5xl">
                                            {hero.topTitle && (
                                                <motion.span
                                                    initial={{ opacity: 0, y: 20 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    className="inline-block text-white text-lg md:text-2xl font-medium mb-4 tracking-tight"
                                                >
                                                    {hero.topTitle}
                                                </motion.span>
                                            )}
                                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-accent-gold text-[clamp(2.5rem,8vw,5.5rem)] font-black leading-[1] tracking-tighter mb-6 italic uppercase max-w-4xl">
                                                {hero.mainTitle}
                                            </h1>
                                            {hero.bottomTitle && (
                                                <p className="text-white/90 text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-3xl font-medium tracking-tight mb-12 leading-tight">
                                                    {hero.bottomTitle}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-5">
                                            {(hero.buttons || []).map((btn, bIdx) => (
                                                <MagneticButton key={bIdx}>
                                                    <a href={btn.link} className={`${bIdx === 0 ? 'bg-bg-dark text-white' : 'bg-transparent text-white border-2 border-white/60'} px-8 py-4 rounded-xl font-bold transition-all hover:bg-accent-purple group flex items-center justify-center relative border border-white/10 text-sm tracking-widest uppercase`}>
                                                        {btn.text}
                                                        <ArrowUpRight className="ml-2 group-hover:rotate-45 transition-transform duration-300" size={16} />
                                                    </a>
                                                </MagneticButton>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute inset-0 z-0">
                            <img src={HeroBg} alt="Hero BG" className="w-full h-full object-cover opacity-20 blur-sm brightness-50" />
                            <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary" />
                        </div>
                        <div className="container mx-auto px-6 relative z-10 text-center">
                            <NoData title="Hero Content" />
                        </div>
                    </div>
                )}

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-20">
                    <div className="w-[1px] h-10 bg-gradient-to-b from-accent-purple to-transparent" />
                </div>
            </section>

            {/* ABOUT SECTION */}
            <SectionWrapper title="Our Story" id="about" className="bg-bg-deep">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center pt-10">
                    <div className="relative fade-up mt-10 lg:mt-0 flex justify-center">
                        <div className="relative max-w-md w-full">
                            <div className="absolute -top-10 -left-10 w-32 h-32 bg-accent-purple/20 blur-[60px] rounded-full" />
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent-gold/20 blur-[60px] rounded-full" />
                            <img
                                src={AboutImg}
                                alt="About Us"
                                className="w-full h-auto object-cover rounded-[80px_30px_80px_30px] border-2 border-accent-gold/30 shadow-2xl relative z-10"
                            />
                        </div>
                    </div>
                    <div className="fade-up text-left">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                                <Monitor size={14} />
                            </div>
                            <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">About Sparkfolws Company</span>
                        </div>
                        <h2 className="text-xl md:text-3xl lg:text-6xl font-black mb-6 italic uppercase leading-tight tracking-tighter text-white">
                            who are we?
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed font-medium mb-10 max-w-lg italic">
                            We are a full-service web and app development company based in Surat, India. Our clients trust us to tell their stories, bring their ideas to life, and create seamless solutions.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-6 border-t border-white/5">
                            <MagneticButton>
                                <button className="bg-bg-dark text-white px-8 py-3 rounded-full font-black italic uppercase tracking-[0.2em] text-[10px] flex items-center hover:bg-accent-purple transition-all border border-white/10">
                                    MISSION <ArrowUpRight className="ml-2" size={14} />
                                </button>
                            </MagneticButton>
                            <MagneticButton>
                                <button className="bg-accent-gold text-primary px-8 py-3 rounded-full font-black italic uppercase tracking-[0.2em] text-[10px] flex items-center hover:scale-105 transition-all">
                                    VISION <ArrowUpRight className="ml-2" size={14} />
                                </button>
                            </MagneticButton>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* SERVICES SECTION */}
            <SectionWrapper title="Our Expertise" id="services" className="bg-primary">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8 text-left">
                    <div className="max-w-xl">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold font-black italic">
                                <ShoppingBag size={14} />
                            </div>
                            <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Service we provide</span>
                        </div>
                        <h2 className="text-xl md:text-3xl font-black italic uppercase leading-none tracking-tighter text-white">
                            Services suited to the expansion of your business.
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.length > 0 ? services.map((service, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-bg-dark/40 backdrop-blur-xl rounded-[30px] group border border-white/5 overflow-hidden transition-all duration-500 fade-up"
                        >
                            <div className="aspect-[16/10] overflow-hidden">
                                <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                            </div>
                            <div className="p-8 pb-10">
                                <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight text-white">{service.title}</h3>
                                <div className="text-gray-400 text-sm mb-8 line-clamp-2" dangerouslySetInnerHTML={{ __html: service.description }} />
                                <div className="pt-6 border-t border-white/5">
                                    <button
                                        onClick={() => navigate(`/service/${service._id}`)}
                                        className="text-accent-gold text-[10px] font-black tracking-[0.3em] uppercase flex items-center group-hover:text-accent-purple transition-all"
                                    >
                                        Explore Service <ArrowUpRight size={14} className="ml-1 transition-transform group-hover:rotate-45" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )) : <NoData title="Services" />}
                </div>
            </SectionWrapper>

            {/* PORTFOLIO SLIDER SECTION */}
            <SectionWrapper title="Portfolio" id="projects" className="bg-bg-deep relative overflow-visible h-auto">
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center space-x-3 mb-4">
                        <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                            <Globe size={14} />
                        </div>
                        <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Our Work</span>
                    </div>
                    <h2 className="text-xl md:text-3xl font-black italic uppercase tracking-tighter text-white">
                        We are enriched with our awesome portfolio
                    </h2>
                </div>

                <div className="relative group/swiper px-4 max-w-7xl mx-auto">
                    {portfolio.length > 0 ? (
                        <>
                            <Swiper
                                modules={[Navigation, Autoplay]}
                                spaceBetween={20}
                                slidesPerView={1}
                                navigation={{
                                    prevEl: '.swiper-portfolio-prev',
                                    nextEl: '.swiper-portfolio-next',
                                }}
                                autoplay={{ delay: 5000, disableOnInteraction: false }}
                                breakpoints={{
                                    640: { slidesPerView: 2 },
                                    1024: { slidesPerView: 3 },
                                    1440: { slidesPerView: 4 },
                                }}
                                loop={portfolio.length > 1}
                                className="portfolio-swiper pb-12"
                            >
                                {portfolio.map((item, i) => (
                                    <SwiperSlide key={i}>
                                        <motion.div
                                            whileHover={{ y: -10 }}
                                            onClick={() => window.open(item.link, '_blank')}
                                            className="bg-bg-dark/40 backdrop-blur-xl rounded-[30px] overflow-hidden border border-white/5 transition-all duration-500 h-full flex flex-col group cursor-pointer"
                                        >
                                            <div className="aspect-square overflow-hidden bg-white/5">
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                                            </div>
                                            <div className="p-6 mt-auto">
                                                <span className="text-accent-gold font-black italic uppercase tracking-[0.2em] text-[10px] mb-2 block">{item.category}</span>
                                                <h3 className="text-lg font-black italic uppercase tracking-tight text-white">{item.title}</h3>
                                            </div>
                                        </motion.div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <button className="swiper-portfolio-prev absolute left-0 top-1/2 -translate-y-1/2 -ml-2 lg:-ml-6 z-20 w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent-gold transition-all backdrop-blur-md">
                                <ArrowUpRight className="-rotate-135" size={16} />
                            </button>
                            <button className="swiper-portfolio-next absolute right-0 top-1/2 -translate-y-1/2 -mr-2 lg:-mr-6 z-20 w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent-gold transition-all backdrop-blur-md">
                                <ArrowUpRight className="rotate-45" size={16} />
                            </button>
                        </>
                    ) : <NoData title="Portfolio Items" />}
                </div>
            </SectionWrapper>

            {/* TESTIMONIALS SECTION */}
            <SectionWrapper title="Our Success" id="testimonials" className="bg-bg-deep relative overflow-visible h-auto">
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center space-x-3 mb-4">
                        <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                            <Star size={14} />
                        </div>
                        <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Testimonials</span>
                    </div>
                    <h2 className="text-xl md:text-3xl font-black italic uppercase tracking-tighter text-white">
                        Few Stories From Our <span className="text-accent-gold">Client</span>
                    </h2>
                </div>

                <div className="relative max-w-5xl mx-auto group/testimonials px-4">
                    {testimonials.length > 0 ? (
                        <>
                            <Swiper
                                modules={[Navigation, Autoplay]}
                                spaceBetween={30}
                                slidesPerView={1}
                                navigation={{
                                    prevEl: '.swiper-test-prev',
                                    nextEl: '.swiper-test-next',
                                }}
                                autoplay={{ delay: 6000, disableOnInteraction: false }}
                                breakpoints={{
                                    0: { slidesPerView: 1 },
                                    1024: { slidesPerView: 2 },
                                }}
                                loop={testimonials.length > 1}
                                className="testimonials-swiper pb-12"
                            >
                                {testimonials.map((item, i) => (
                                    <SwiperSlide key={i}>
                                        <motion.div
                                            className="bg-bg-dark/30 backdrop-blur-xl rounded-[30px] p-6 border border-white/5 hover:border-accent-purple/20 transition-all duration-500 flex flex-col md:flex-row gap-6 relative overflow-hidden h-full items-center"
                                        >
                                            <div className="absolute top-6 right-6 text-accent-gold/20">
                                                <Quote size={30} />
                                            </div>
                                            <div className="w-20 h-20 flex-shrink-0 relative">
                                                <div className="absolute inset-0 bg-accent-gold/20 rotate-45 rounded-xl blur-xl" />
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover rounded-2xl relative z-10 border border-accent-gold/30 [clip-path:polygon(50%_0%,_100%_50%,_50%_100%,_0%_50%)]"
                                                />
                                            </div>
                                            <div className="flex-1 text-center md:text-left">
                                                <div className="text-gray-400 text-sm md:text-base font-medium leading-relaxed mb-6 italic line-clamp-4" dangerouslySetInnerHTML={{ __html: item.content }} />
                                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-white/5 pt-4">
                                                    <div className="space-y-1">
                                                        <h4 className="text-lg font-black italic uppercase tracking-tight text-white">{item.name}</h4>
                                                        <p className="text-accent-gold text-[8px] font-bold uppercase tracking-widest">{item.role}</p>
                                                    </div>
                                                    <div className="flex space-x-1 text-accent-gold justify-center md:justify-start">
                                                        {[...Array(item.rating || 5)].map((_, idx) => <Star key={idx} size={10} fill="currentColor" />)}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <button className="swiper-test-prev absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-bg-dark border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent-purple transition-all opacity-0 group-hover/testimonials:opacity-100">
                                <ArrowUpRight className="-rotate-135" size={16} />
                            </button>
                            <button className="swiper-test-next absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-bg-dark border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent-purple transition-all opacity-0 group-hover/testimonials:opacity-100">
                                <ArrowUpRight className="rotate-45" size={16} />
                            </button>
                        </>
                    ) : <NoData title="Testimonials" />}
                </div>
            </SectionWrapper>

            {/* MISSION VISION GOAL SECTION */}
            <section className="bg-primary py-20 border-t border-white/5" id="mission">
                <div className="container mx-auto px-6 space-y-24">
                    {/* OUR MISSION */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative group overflow-hidden rounded-[30px_10px_30px_10px] aspect-video flex items-center justify-center border border-white/10 shadow-2xl">
                            <div className="absolute inset-0 bg-accent-purple/30 mix-blend-overlay z-10" />
                            <img src={MissionImg} alt="Mission" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                        </div>
                        <div className="fade-up">
                            <div className="flex items-center space-x-3 mb-6 group">
                                <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                                    <Star size={14} fill="currentColor" />
                                </div>
                                <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Our Mission</span>
                            </div>
                            <div className="space-y-6">
                                {[
                                    "To deliver innovative and reliable IT solutions that solve real-world business challenges",
                                    "To empower organizations through intelligent automation and data-driven strategies",
                                    "To ensure quality, agility, and security in every project we undertake",
                                    "To create value for our clients by aligning technology with business goals",
                                    "To foster a culture of collaboration, learning, and continuous improvement"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start space-x-5 group">
                                        <div className="mt-1 w-6 h-6 border border-accent-gold/30 rounded-lg flex items-center justify-center text-accent-gold bg-accent-gold/5 group-hover:bg-accent-gold group-hover:text-primary transition-all duration-500">
                                            <ArrowUpRight size={10} className="rotate-45" />
                                        </div>
                                        <p className="text-gray-400 text-base md:text-lg font-medium leading-relaxed group-hover:text-white transition-colors duration-500">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* OUR VISION */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1 fade-up">
                            <div className="flex items-center space-x-3 mb-6 group">
                                <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                                    <Globe size={14} />
                                </div>
                                <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Our Vision</span>
                            </div>
                            <div className="space-y-6">
                                {[
                                    "To become a global leader in digital transformation and IT innovation",
                                    "To be the go-to technology partner for businesses worldwide",
                                    "To drive sustainable growth through future-ready technologies",
                                    "To shape a smarter world with responsible and impactful tech solutions",
                                    "To build a legacy of excellence, trust, and customer satisfaction"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start space-x-5 group">
                                        <div className="mt-1 w-6 h-6 border border-accent-gold/30 rounded-lg flex items-center justify-center text-accent-gold bg-accent-gold/5 group-hover:bg-accent-gold group-hover:text-primary transition-all duration-500">
                                            <ArrowUpRight size={10} className="rotate-45" />
                                        </div>
                                        <p className="text-gray-400 text-base md:text-lg font-medium leading-relaxed group-hover:text-white transition-colors duration-500">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative group overflow-hidden rounded-[10px_30px_10px_30px] aspect-video flex items-center justify-center border border-white/10 shadow-2xl">
                            <div className="absolute inset-0 bg-accent-purple/50 mix-blend-overlay z-10" />
                            <img src={VisionImg} alt="Vision" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                        </div>
                    </div>

                    {/* OUR GOAL */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative group overflow-hidden rounded-[30px_10px_30px_10px] aspect-video flex items-center justify-center border border-white/10 shadow-2xl">
                            <div className="absolute inset-0 bg-accent-gold/20 mix-blend-overlay z-10" />
                            <img src={GoalImg} alt="Goal" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                        </div>
                        <div className="fade-up">
                            <div className="flex items-center space-x-3 mb-6 group">
                                <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                                    <ShoppingBag size={14} />
                                </div>
                                <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Our Goal</span>
                            </div>
                            <div className="space-y-6">
                                {[
                                    "Deliver intelligent and scalable IT solutions tailored to business needs",
                                    "Drive innovation through cutting-edge technologies like AI, cloud, and data engineering",
                                    "Enhance operational performance with secure and efficient systems",
                                    "Support digital transformation across industries",
                                    "Build long-term partnerships with our clients based on trust and results",
                                    "Empower businesses to unlock the full potential of their data",
                                    "Continuously evolve to stay ahead in a rapidly changing tech landscape"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start space-x-5 group">
                                        <div className="mt-1 w-6 h-6 border border-accent-gold/30 rounded-lg flex items-center justify-center text-accent-gold bg-accent-gold/5 group-hover:bg-accent-gold group-hover:text-primary transition-all duration-500">
                                            <ArrowUpRight size={10} className="rotate-45" />
                                        </div>
                                        <p className="text-gray-400 text-base md:text-lg font-medium leading-relaxed group-hover:text-white transition-colors duration-500">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BLOG SECTION */}
            <SectionWrapper title="Our Latest Blog" id="blog" className="bg-bg-deep h-auto">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6 text-left">
                    <div className="max-w-2xl">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold font-black italic">
                                <Calendar size={14} />
                            </div>
                            <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Our Latest Blog</span>
                        </div>
                        <h2 className="text-xl md:text-3xl font-black italic uppercase leading-none tracking-tighter text-white">
                            Exploring Its Potential in <br /> Various <span className="text-accent-gold">Industries.</span>
                        </h2>
                    </div>
                    <MagneticButton>
                        <button
                            onClick={() => navigate('/blogs')}
                            className="bg-accent-gold text-primary px-8 py-3 rounded-xl font-black italic uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-lg"
                        >
                            VIEW ALL POST
                        </button>
                    </MagneticButton>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {blogPosts.length > 0 ? blogPosts.map((post, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-bg-dark/40 backdrop-blur-xl rounded-[30px] overflow-hidden border border-white/5 transition-all duration-500 group flex flex-col"
                        >
                            <div className="relative aspect-video overflow-hidden">
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="bg-accent-gold p-3 rounded-lg flex items-center space-x-4 shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <div className="flex items-center text-primary font-black italic uppercase text-[8px] tracking-[0.2em]">
                                            <Calendar size={10} className="mr-2" /> {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </div>
                                        <div className="w-[1px] h-3 bg-primary/20" />
                                        <div className="flex items-center text-primary font-black italic uppercase text-[8px] tracking-[0.2em]">
                                            <ArrowUpRight size={10} className="mr-2" /> {post.author}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 md:p-10 flex flex-col">
                                <h3 className="text-lg md:text-xl font-black italic uppercase tracking-tight mb-4 leading-tight group-hover:text-accent-gold transition-colors text-white">{post.title}</h3>
                                <div className="text-gray-400 text-sm line-clamp-3 mb-8 font-medium leading-relaxed italic" dangerouslySetInnerHTML={{ __html: post.content }} />
                                <button
                                    onClick={() => navigate(`/blog/${post._id}`)}
                                    className="text-accent-gold font-black italic uppercase tracking-[0.3em] text-[10px] flex items-center group-hover:translate-x-2 transition-transform mt-auto"
                                >
                                    READ MORE <ArrowUpRight size={14} className="ml-1" />
                                </button>
                            </div>
                        </motion.div>
                    )) : <NoData title="Blogs" />}
                </div>
            </SectionWrapper>

            {/* CONTACT SECTION */}
            <SectionWrapper title="Contact Us" id="contact" className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-10 text-left">
                    {/* LEFT FORM */}
                    <div className="fade-up">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-8 h-8 border-2 border-accent-gold rounded-full flex items-center justify-center text-accent-gold">
                                <Mail size={14} />
                            </div>
                            <span className="text-accent-gold font-black uppercase italic tracking-[0.2em] text-[10px]">Contact Us</span>
                        </div>
                        <h2 className="text-xl md:text-3xl font-black italic uppercase leading-tight tracking-tighter text-primary mb-10">
                            Create an Online <span className="text-accent-gold italic">Appointment</span> System <br /> for Seamless Business Planning.
                        </h2>

                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Your Name *" className="bg-gray-100 p-5 rounded-xl outline-none focus:ring-2 focus:ring-accent-gold transition-all font-medium text-primary text-sm" required />
                                <input type="email" placeholder="Your E-Mail *" className="bg-gray-100 p-5 rounded-xl outline-none focus:ring-2 focus:ring-accent-gold transition-all font-medium text-primary text-sm" required />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Subject *" className="bg-gray-100 p-5 rounded-xl outline-none focus:ring-2 focus:ring-accent-gold transition-all font-medium text-primary text-sm" required />
                                <input type="tel" placeholder="Mobile Number *" className="bg-gray-100 p-5 rounded-xl outline-none focus:ring-2 focus:ring-accent-gold transition-all font-medium text-primary text-sm" required />
                            </div>
                            <textarea placeholder="Tap To Wright Message (Optional)" rows="5" className="w-full bg-gray-100 p-6 rounded-xl outline-none focus:ring-2 focus:ring-accent-gold transition-all font-medium text-primary text-sm resize-none"></textarea>
                            <MagneticButton>
                                <button className="bg-accent-gold text-primary px-8 py-4 rounded-full font-black italic uppercase tracking-[0.2em] text-[10px] hover:scale-105 transition-all shadow-lg flex items-center group">
                                    SEND NOW <ArrowUpRight className="ml-2 group-hover:rotate-45 transition-transform" size={14} />
                                </button>
                            </MagneticButton>
                        </form>
                    </div>

                    {/* RIGHT INFO CARD */}
                    <div className="fade-up delay-200">
                        <div className="bg-bg-dark rounded-[30px] p-8 md:p-10 shadow-2xl overflow-hidden relative group">
                            <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase mb-8 text-white">Connect with us</h3>

                            <div className="space-y-6 relative z-10">
                                <div>
                                    <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[8px] mb-3">Head office address:</p>
                                    <div className="bg-bg-deep border border-white/5 p-5 rounded-xl flex items-start space-x-4">
                                        <div className="text-accent-gold mt-1"><MapPin size={20} /></div>
                                        <a target='_blank' href='https://www.google.com/maps/place/Elephanta+Business+Hub/@21.229457,72.809569,15z/data=!4m6!3m5!1s0x3be04f9c302d6b37:0x706ed0620154d93!8m2!3d21.2294567!4d72.8095692!16s%2Fg%2F11rq2bd5cs?hl=en&entry=ttu&g_ep=EgoyMDI1MDQzMC4xIKXMDSoASAFQAw%3D%3D' className="text-white text-xs md:text-sm font-bold italic leading-relaxed">
                                            504 Elephanta Business Hub, Hari Darshan Society, Dabholi, Surat, Gujarat 395004.
                                        </a>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[8px] mb-3">Call for inquiry</p>
                                    <div className="bg-bg-deep border border-white/5 p-5 rounded-xl flex items-center space-x-4">
                                        <div className="text-accent-gold"><Phone size={20} /></div>
                                        <a className="text-white text-base md:text-lg font-bold italic" href="tel:+919313932078">+91 93139 32078</a>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[8px] mb-3">Email</p>
                                    <div className="bg-bg-deep border border-white/5 p-5 rounded-xl flex items-center space-x-4">
                                        <div className="text-accent-gold"><Mail size={20} /></div>
                                        <a className="text-white text-base md:text-lg font-bold italic" href="mailto:info.sparkflows@gmail.com">info.sparkflows@gmail.com</a>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <div className="w-full h-48 md:h-56 rounded-[20px] overflow-hidden border border-white/10 transition-all shadow-md">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.0601898771947!2d72.80699427603747!3d21.229461680853422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f9c302d6b37%3A0x706ed0620154d93!2sElephanta%20Business%20Hub!5e0!3m2!1sen!2sin!4v1775060787075!5m2!1sen!2sin"
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen=""
                                            loading="lazy">
                                        </iframe>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Home;
