import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { bookingService, analyticsService, rewardService } from '../services/api';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [rewards, setRewards] = useState(null);
    const [loading, setLoading] = useState(true);

    const [selectedTicket, setSelectedTicket] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [bookingsRes, statsRes, rewardsRes] = await Promise.all([
                    bookingService.getMyBookings(),
                    analyticsService.getStats(),
                    rewardService.getRewards()
                ]);
                setBookings(bookingsRes.data?.bookings || []);
                setStats(statsRes.data);
                setRewards(rewardsRes.data);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-base">
            <div className="spinner border-brand"></div>
        </div>
    );

    return (
        <div className="bg-base min-h-screen py-16 px-6 fade-in relative">
            <div className="container mx-auto max-w-7xl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-8 h-[2px] bg-brand"></span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Account Workspace</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
                            Welcome back, <span className="text-brand">{user?.name?.split(' ')[0]}</span>
                        </h1>
                        <p className="text-sm font-bold text-text-muted">Managing your premium travel logistics in real-time.</p>
                    </div>
                </div>

                {/* Modern Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[120px]">
                    
                    {/* Bento Cell 1: Welcome Hero (High Impact) */}
                    <div className="md:col-span-8 md:row-span-3 bg-white rounded-[3.5rem] p-12 flex flex-col justify-center border border-slate-100 soft-shadow relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[100px] -mr-48 -mt-48 transition-all group-hover:bg-brand/10"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="w-12 h-[2px] bg-brand"></span>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Command Center v2.0</span>
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[0.9] mb-6">
                                Protocol Active, <br />
                                <span className="text-brand">{user?.name?.split(' ')[0]}</span>
                            </h1>
                            <p className="text-lg font-medium text-text-muted max-w-md">Your premium transit infrastructure is synchronized and ready for deployment.</p>
                        </div>
                    </div>

                    {/* Bento Cell 2: Velocity Stat (Compact) */}
                    <div className="md:col-span-4 md:row-span-2 bg-slate-900 rounded-[3rem] p-8 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/20 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand/30 transition-all"></div>
                        <div className="relative z-10 flex items-center justify-between">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Velocity</span>
                            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                            </div>
                        </div>
                        <div className="relative z-10">
                            <div className="text-5xl font-black tabular-nums leading-none">{stats?.total_trips || 0}</div>
                            <p className="text-[10px] font-bold text-brand uppercase mt-2">Active Archives</p>
                        </div>
                    </div>

                    {/* Bento Cell 3: Carbon Stat (Compact) */}
                    <div className="md:col-span-4 md:row-span-2 bg-emerald-50 rounded-[3rem] p-8 border border-emerald-100 flex flex-col justify-between group transition-all hover:bg-emerald-100/50">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-emerald-600/60 uppercase tracking-widest">Eco Impact</span>
                            <div className="w-8 h-8 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                            </div>
                        </div>
                        <div>
                            <div className="text-4xl font-black text-emerald-900 tabular-nums leading-none">{stats?.carbon_saved_kg || 0}kg</div>
                            <p className="text-[10px] font-bold text-emerald-600 uppercase mt-2">Offset Certified</p>
                        </div>
                    </div>

                    {/* Bento Cell 4: Loyalty/BP (Wide) */}
                    <div className="md:col-span-4 md:row-span-1 bg-white rounded-[2.5rem] p-6 border border-slate-100 soft-shadow flex items-center justify-between group transition-all hover:border-amber-200">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Yield Balance</p>
                                <div className="text-xl font-black text-slate-900">{rewards?.points || 0} BP</div>
                            </div>
                        </div>
                        <Link to="/rewards" className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-brand hover:text-white transition-all">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                    </div>

                    {/* Bento Cell 5: Activity Archives (Largest Workspace) */}
                    <div className="md:col-span-8 md:row-span-6 bg-white rounded-[3.5rem] p-12 border border-slate-100 soft-shadow overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none">Travel Archives</h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Verified Logistics History</p>
                            </div>
                            <Link to="/search" className="button-premium text-xs">Initialize Search</Link>
                        </div>

                        <div className="flex-grow overflow-y-auto pr-4 custom-scrollbar">
                            {bookings.length > 0 ? (
                                <div className="space-y-4">
                                    {bookings.map((booking, i) => (
                                        <div key={i} className="group p-6 rounded-[2rem] border border-slate-50 hover:border-brand/10 hover:bg-slate-50 transition-all flex items-center justify-between">
                                            <div className="flex items-center gap-6">
                                                <div className="w-14 h-14 bg-white rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-brand transition-colors">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                </div>
                                                <div>
                                                    <h4 className="text-lg font-black text-slate-900 leading-tight">{booking.bus_name}</h4>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                                                        {booking.source} <span className="text-brand/30">→</span> {booking.destination}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="text-right hidden sm:block">
                                                    <div className="text-xl font-black text-slate-900">₹{booking.total_price}</div>
                                                    <div className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Authenticated</div>
                                                </div>
                                                <button 
                                                    onClick={() => setSelectedTicket(booking)}
                                                    className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all transform active:scale-90"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center p-12 py-20">
                                    <div className="w-24 h-24 bg-slate-50 text-slate-200 rounded-[2rem] flex items-center justify-center mb-8">
                                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 mb-3">Workspace Empty</h3>
                                    <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto mb-10">Deploy your first fleet journey to begin population of this logistical node.</p>
                                    <Link to="/search" className="button-premium">Explore Fleets</Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bento Cell 6: Elite Tier Badge (Vertical Wide) */}
                    <div className="md:col-span-4 md:row-span-3 bg-brand rounded-[3rem] p-10 text-white shadow-xl shadow-brand/20 relative overflow-hidden flex flex-col justify-between group">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-dark/20 to-transparent"></div>
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black mb-2 italic">Elite Tier</h3>
                            <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-8">Logistics Status: Operational</p>
                            
                            <div className="flex flex-wrap gap-4 mb-10">
                                {(rewards?.badges || ['Pioneer', 'Sustainer']).map((badge, i) => (
                                    <div key={i} className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 transform hover:scale-110 hover:-rotate-6 transition-all" title={badge}>
                                        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" /></svg>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <Link to="/rewards" className="relative z-10 py-5 bg-white text-brand rounded-[1.5rem] font-black text-center text-sm shadow-xl hover:bg-slate-50 transition-all active:scale-95">
                            Access Loyalty Terminal
                        </Link>
                    </div>

                    {/* Bento Cell 7: Quick Links (Vertical Short) */}
                    <div className="md:col-span-4 md:row-span-3 bg-slate-50 rounded-[3rem] p-10 border border-slate-100 flex flex-col">
                        <h3 className="text-xl font-black text-slate-900 mb-8 leading-none">Internal Links</h3>
                        <div className="space-y-3 flex-grow">
                            {[
                                { to: '/search', label: 'Fleet Search', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg> },
                                { to: '/profile', label: 'Credentials', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
                                { to: '/analytics', label: 'Intelligence', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
                                { to: '/report-issue', label: 'Support Node', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> }
                            ].map(link => (
                                <Link key={link.to} to={link.to} className="flex items-center gap-4 p-4 hover:bg-white hover:soft-shadow rounded-2xl transition-all group">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-brand transition-colors border border-transparent group-hover:border-brand/10">
                                        {link.icon}
                                    </div>
                                    <span className="text-sm font-black text-slate-600 group-hover:text-slate-900 transition-colors uppercase tracking-widest">{link.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Ticket Visualization Overlay */}
            {selectedTicket && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
                    <div className="bg-white w-full max-w-md rounded-[3rem] overflow-hidden shadow-2xl fade-in border border-slate-100">
                        <div className="bg-slate-900 p-10 text-white relative">
                            <button onClick={() => setSelectedTicket(null)} className="absolute top-8 right-8 text-slate-400 hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                            <h3 className="text-2xl font-black tracking-tight leading-none mb-2">Fleet Ticket</h3>
                            <p className="text-[10px] font-black text-brand uppercase tracking-widest">ID: {selectedTicket.booking_id}</p>
                        </div>
                        <div className="p-10 space-y-10">
                            <div className="flex justify-between items-center bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Origin</p>
                                    <h4 className="text-lg font-black text-slate-900">{selectedTicket.source}</h4>
                                </div>
                                <div className="flex flex-col items-center">
                                    <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Target</p>
                                    <h4 className="text-lg font-black text-slate-900">{selectedTicket.destination}</h4>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Intelligence</p>
                                    <p className="font-bold text-slate-900">{selectedTicket.bus_name}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Schedule</p>
                                    <p className="font-bold text-slate-900">{selectedTicket.travel_date}</p>
                                </div>
                            </div>

                            <div className="flex justify-center pt-6">
                                <div className="p-4 rounded-3xl border-2 border-dashed border-slate-200">
                                    <div className="w-32 h-32 bg-slate-900 rounded-2xl flex items-center justify-center">
                                         <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h4v4H3V3zm0 7h4v4H3v-4zm0 7h4v4H3v-4zm7-14h4v4h-4V3zm0 7h4v4h-4v-4zm0 7h4v4h-4v-4zm7-14h4v4h-4V3zm0 7h4v4h-4v-4zm0 7h4v4h-4v-4zM4 4v2h2V4H4zm0 7v2h2v-2H4zm0 7v2h2v-2H4zm7-14v2h2V4h-2zm0 7v2h2v-2h-2zm0 7v2h2v-2h-2zm7-14v2h2V4h-2zm0 7v2h2v-2h-2zm0 7v2h2v-2h-2z" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
