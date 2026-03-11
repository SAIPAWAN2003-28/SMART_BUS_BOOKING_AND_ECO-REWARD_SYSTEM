import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const announcements = [
        { id: 1, tag: 'New Route', text: 'Bangalore–Mysore express now operates twice daily (6 AM & 8 PM).', date: 'March 10, 2026', color: 'bg-blue-50 border-blue-200 text-blue-700' },
        { id: 2, tag: 'Festival Offer', text: 'Get 20% off on all bookings during Ugadi week (Mar 29 – Apr 5).', date: 'March 8, 2026', color: 'bg-green-50 border-green-200 text-green-700' },
        { id: 3, tag: 'Maintenance', text: 'Platform maintenance scheduled on March 15 from 2–4 AM IST.', date: 'March 5, 2026', color: 'bg-amber-50 border-amber-200 text-amber-700' },
    ];

    const highlights = [
        { emoji: '🚌', stat: '500+', label: 'Bus Operators' },
        { emoji: '🏙️', stat: '200+', label: 'Cities Covered' },
        { emoji: '🎫', stat: '50,000+', label: 'Happy Travellers' },
        { emoji: '⭐', stat: '4.8 / 5', label: 'Average Rating' },
    ];

    const popularRoutes = [
        { from: 'Bangalore', to: 'Chennai', time: '5h 30m', price: '₹499' },
        { from: 'Mumbai', to: 'Pune', time: '3h 15m', price: '₹299' },
        { from: 'Delhi', to: 'Jaipur', time: '4h', price: '₹349' },
        { from: 'Hyderabad', to: 'Bangalore', time: '8h', price: '₹699' },
        { from: 'Chennai', to: 'Coimbatore', time: '5h', price: '₹399' },
        { from: 'Bangalore', to: 'Mysore', time: '3h', price: '₹199' },
    ];

    return (
        <div className="bg-gray-50 min-h-screen fade-in">

            {/* Hero Banner */}
            <div className="bg-gradient-to-br from-primary via-primary/90 to-violet-700 text-white py-16 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                        Welcome to <span className="opacity-90">BusTrack</span>
                    </h1>
                    <p className="text-primary/20 text-white/80 text-lg max-w-2xl mx-auto mb-8">
                        Your one-stop platform for bus bookings, live tracking, and seamless travel across India.
                    </p>
                    <Link
                        to="/search"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-2xl font-black shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        Search Buses Now
                    </Link>
                </div>
            </div>

            <div className="container mx-auto max-w-6xl px-6 py-12">

                {/* Travel Highlights */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
                    {highlights.map(h => (
                        <div key={h.label} className="bg-white rounded-3xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-all">
                            <div className="text-3xl mb-2">{h.emoji}</div>
                            <div className="text-2xl font-black text-accent">{h.stat}</div>
                            <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{h.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Popular Routes */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-black text-accent tracking-tight mb-6">Popular Routes</h2>
                        <div className="space-y-3">
                            {popularRoutes.map((r, i) => (
                                <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black text-sm">
                                            🚌
                                        </div>
                                        <div>
                                            <span className="font-black text-accent">{r.from}</span>
                                            <span className="text-gray-400 mx-2">→</span>
                                            <span className="font-black text-accent">{r.to}</span>
                                            <p className="text-xs text-gray-400 mt-0.5">{r.time} journey</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-black text-primary text-lg">{r.price}</div>
                                        <Link
                                            to="/search"
                                            className="text-xs font-bold text-primary/70 hover:text-primary"
                                        >
                                            Book →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Announcements */}
                    <div>
                        <h2 className="text-2xl font-black text-accent tracking-tight mb-6">Announcements</h2>
                        <div className="space-y-4">
                            {announcements.map(a => (
                                <div key={a.id} className={`p-5 rounded-2xl border ${a.color}`}>
                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-70">{a.tag}</span>
                                    <p className="font-bold text-sm mt-1 leading-relaxed">{a.text}</p>
                                    <p className="text-[10px] font-bold opacity-50 mt-2">{a.date}</p>
                                </div>
                            ))}
                        </div>

                        {/* Tips Box */}
                        <div className="mt-6 bg-primary/5 border border-primary/20 rounded-2xl p-5">
                            <h3 className="font-black text-primary text-sm mb-3">💡 Travel Tips</h3>
                            <ul className="text-xs text-gray-500 space-y-2">
                                <li>• Book at least 2 days in advance for better seat availability.</li>
                                <li>• Choose window seats for a scenic journey.</li>
                                <li>• Carry a valid ID along with your e-ticket.</li>
                                <li>• Earn reward points on every booking!</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
