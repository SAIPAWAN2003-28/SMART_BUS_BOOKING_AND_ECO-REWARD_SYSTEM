import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
    const { user, loading } = useAuth();

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-base">
            <div className="spinner border-brand"></div>
        </div>
    );
    if (user) return <Navigate to="/dashboard" />;

    const features = [
        { 
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>, 
            title: 'Easy Booking', 
            desc: 'Book your bus ticket in under 2 minutes from any device.' 
        },
        { 
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>, 
            title: 'Secure Payment', 
            desc: 'Multiple payment options with 256-bit SSL encryption.' 
        },
        { 
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, 
            title: 'Instant Confirmation', 
            desc: 'Get your e-ticket and PDF receipt immediately after booking.' 
        },
    ];

    return (
        <div className="min-h-screen bg-base text-text-main fade-in overflow-x-hidden">

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/5 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand/5 rounded-full blur-[100px]"></div>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand/5 border border-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-10">
                        <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
                        Next-Gen Bus Intelligence Platform
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[0.95] text-slate-900">
                        Premium Travel <br />
                        <span className="text-brand">Infrastructure.</span>
                    </h1>

                    <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
                        Effortless booking, real-time tracking, and enterprise-grade security for the modern traveler.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/register"
                            className="px-12 py-5 bg-brand text-white rounded-2xl font-black text-lg shadow-2xl shadow-brand/20 hover:bg-brand-dark transition-all transform hover:-translate-y-1"
                        >
                            Get Started
                        </Link>
                        <Link
                            to="/login"
                            className="px-12 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all transform hover:-translate-y-1"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section: Modern Bento Showcase */}
            <section className="py-32 px-6 bg-surface">
                <div className="container mx-auto max-w-7xl">
                    <div className="max-w-2xl mb-24">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-[2px] bg-brand"></span>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Engineering Excellence</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-8 leading-[0.95]">Architecture of <br/> the Modern Voyager.</h2>
                        <p className="text-text-muted text-lg font-medium max-w-lg">Every logistical interaction re-imagined for extreme precision and real-time synchronization.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[160px]">
                        {/* Feature 1: Easy Booking (Top Large) */}
                        <div className="md:col-span-8 md:row-span-3 bg-white p-12 rounded-[3.5rem] border border-slate-100 soft-shadow group hover:border-brand/20 transition-all flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-brand/10 transition-all"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-brand/5 text-brand rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <h3 className="text-3xl font-black text-slate-900 mb-6">Frictionless Deployment</h3>
                                <p className="text-text-muted leading-relaxed text-lg font-medium max-w-md">Initialize your transit logistics in under 120 seconds. Optimized for high-velocity scheduling across all satellite nodes.</p>
                            </div>
                        </div>

                        {/* Feature 2: Secure Payment (Right Vertical) */}
                        <div className="md:col-span-4 md:row-span-4 bg-slate-900 p-12 rounded-[3.5rem] text-white shadow-2xl flex flex-col justify-between group relative overflow-hidden">
                             <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand/10 rounded-full blur-[60px] -mr-24 -mb-24"></div>
                             <div className="relative z-10">
                                <div className="w-14 h-14 bg-white/10 text-brand rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-12 transition-all">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                </div>
                                <h3 className="text-2xl font-black mb-6">Encrypted Channels</h3>
                                <p className="text-slate-400 leading-relaxed font-bold text-sm">256-bit SSL encapsulation for all financial intelligence transmissions. Secure protocol guaranteed.</p>
                             </div>
                             <div className="relative z-10 pt-10 mt-10 border-t border-white/5">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Security Alpha Active</span>
                                </div>
                             </div>
                        </div>

                        {/* Feature 3: Confirmation (Bottom Wide) */}
                        <div className="md:col-span-4 md:row-span-2 bg-brand p-10 rounded-[3rem] text-white shadow-xl shadow-brand/20 flex flex-col justify-between group">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-black italic">Instant Verification</h3>
                        </div>

                        {/* Feature 4: Eco Impact (Bottom Small) */}
                        <div className="md:col-span-4 md:row-span-2 bg-emerald-50 p-10 rounded-[3rem] border border-emerald-100 flex flex-col justify-between group transition-all hover:bg-emerald-100/50">
                             <div className="text-emerald-600">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                             </div>
                             <div>
                                <h3 className="text-xl font-black text-emerald-900 leading-none">Eco Sustain</h3>
                                <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mt-2">Zero Emissions Impact</p>
                             </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-32 px-6 text-center">
                <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] p-16 md:p-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8 relative z-10 leading-tight">Ready to transform your <br /> travel experience?</h2>
                    <Link to="/register" className="inline-block px-12 py-5 bg-brand text-white rounded-2xl font-black text-lg shadow-xl shadow-brand/20 hover:bg-brand-dark transition-all transform hover:-translate-y-1 relative z-10">
                        Join BusTrack Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Landing;
