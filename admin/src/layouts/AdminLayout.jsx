import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Globe, Star, Calendar, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

const menuItems = [
    { title: 'Hero Section', icon: Home, path: '/hero' },
    { title: 'Services', icon: ShoppingBag, path: '/services' },
    { title: 'Portfolio', icon: Globe, path: '/portfolio' },
    { title: 'Testimonials', icon: Star, path: '/testimonials' },
    { title: 'Blog', icon: Calendar, path: '/blog' },
];

const AdminLayout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="flex min-h-screen bg-bg-dark">
            {/* Sidebar */}
            <div className="w-64 bg-primary border-r border-white/5 flex flex-col fixed inset-y-0">
                <div className="p-8">
                    <h2 className="text-2xl font-black italic text-accent-gold uppercase tracking-tighter">Sparkflow</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Admin Panel</p>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold italic uppercase text-xs tracking-widest",
                                location.pathname === item.path 
                                    ? "bg-accent-gold text-primary shadow-lg shadow-accent-gold/20" 
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon size={18} />
                            <span>{item.title}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all font-bold italic uppercase text-xs tracking-widest w-full">
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-10">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
