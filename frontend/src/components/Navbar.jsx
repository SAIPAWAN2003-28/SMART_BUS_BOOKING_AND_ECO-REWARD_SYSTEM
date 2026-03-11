import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    const isActive = (path) => location.pathname === path
        ? 'text-brand bg-brand-light'
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50';

    const navLinks = user ? [
        { 
            to: '/dashboard', 
            label: 'Dashboard', 
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> 
        },
        { 
            to: '/search', 
            label: 'Book Bus', 
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg> 
        },
        { 
            to: '/rewards', 
            label: 'Rewards', 
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> 
        },
        { 
            to: '/analytics', 
            label: 'Analytics', 
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> 
        },
        { 
            to: '/profile', 
            label: 'Profile', 
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> 
        },
    ] : [];

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 transition-all">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <Link to={user ? '/dashboard' : '/'} className="flex items-center space-x-3 group">
                        <div className="bg-brand w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            </svg>
                        </div>
                        <span className="text-2xl font-black text-slate-900 tracking-tight">
                            Bus<span className="text-brand">Track</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-2">
                        {user ? (
                            <>
                                {navLinks.map(({ to, label, icon }) => (
                                    <Link key={to} to={to} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${isActive(to)}`}>
                                        {icon}
                                        {label}
                                    </Link>
                                ))}
                                {isAdmin && (
                                    <Link to="/admin" className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold ${isActive('/admin')}`}>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                        Admin
                                    </Link>
                                )}
                                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-slate-200">
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-slate-600 hover:text-brand font-bold text-sm px-4 py-2">Sign In</Link>
                                <Link to="/register" className="bg-brand text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-dark shadow-xl shadow-brand/20 transition-all transform hover:-translate-y-0.5">Get Started</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button className="lg:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            }
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {isMenuOpen && (
                <div className="lg:hidden border-t bg-white px-4 py-4 space-y-1 fade-in shadow-lg">
                    {user ? (
                        <>
                            <div className="flex items-center gap-3 py-3 mb-2 border-b">
                                <div className="w-9 h-9 bg-primary/10 text-primary rounded-full flex items-center justify-center font-black">
                                    {user.name?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <p className="font-black text-accent text-sm">{user.name}</p>
                                    <p className="text-xs text-gray-400">{user.email}</p>
                                </div>
                            </div>
                            {navLinks.map(({ to, label }) => (
                                <Link
                                    key={to} to={to}
                                    className={`block py-2.5 px-3 rounded-xl text-sm ${isActive(to)}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {label}
                                </Link>
                            ))}
                            {isAdmin && (
                                <Link to="/admin" className="block py-2.5 px-3 rounded-xl text-sm text-primary font-bold" onClick={() => setIsMenuOpen(false)}>Admin</Link>
                            )}
                            <button
                                onClick={handleLogout}
                                className="w-full mt-2 py-3 px-3 rounded-xl text-left text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <div className="flex flex-col gap-2 pt-2">
                            <Link to="/login" className="py-3 px-3 text-center text-accent font-semibold text-sm" onClick={() => setIsMenuOpen(false)}>Login</Link>
                            <Link to="/register" className="py-3 bg-primary text-white text-center rounded-xl font-bold text-sm" onClick={() => setIsMenuOpen(false)}>Register</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
