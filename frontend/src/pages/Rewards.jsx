import React, { useState, useEffect } from 'react';
import { rewardService } from '../services/api';

const Rewards = () => {
    const [rewards, setRewards] = useState(null);
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [redeeming, setRedeeming] = useState(null);

    const fetchRewards = async () => {
        try {
            const [rewardsRes, couponsRes] = await Promise.all([
                rewardService.getRewards(),
                rewardService.getCoupons()
            ]);
            setRewards(rewardsRes.data.rewards);
            setCoupons(couponsRes.data.coupons);
        } catch (err) {
            console.error('Error fetching rewards:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRewards();
    }, []);

    const handleRedeem = async (couponId) => {
        setRedeeming(couponId);
        try {
            await rewardService.redeem(couponId);
            alert('Coupon redeemed successfully!');
            fetchRewards();
        } catch (err) {
            alert(err.response?.data?.error || 'Redemption failed');
        } finally {
            setRedeeming(null);
        }
    };

    const badges = [
        { title: 'First Journey', desc: 'Logistics verification complete.', trips: 1, icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> },
        { title: 'Explorer', desc: 'Five distinct travel nodes mapped.', trips: 5, icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
        { title: 'Frequent Traveler', desc: 'Ten unit operations archiving.', trips: 10, icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> },
        { title: 'Super Commuter', desc: 'Ultimate operational loyalist (25).', trips: 25, icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg> }
    ];

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-base">
            <div className="spinner border-brand"></div>
        </div>
    );

    return (
        <div className="bg-base min-h-screen py-16 px-6 fade-in">
            <div className="container mx-auto max-w-7xl">
                
                {/* Header Context */}
                <div className="mb-16">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-[2px] bg-brand"></span>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Loyalty Console</span>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">Elite Rewards</h1>
                    <p className="text-sm font-bold text-text-muted max-w-2xl">Accumulate operational value and redeem premium travel vouchers as you scale your journey velocity.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

                    {/* Value Matrix Side Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900 p-12 rounded-[4rem] shadow-2xl text-white text-center sticky top-24 overflow-hidden border border-white/5">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-brand/20 rounded-full blur-[80px] -mr-24 -mt-24"></div>
                            <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-white/10 glass">
                                 <svg className="w-10 h-10 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Operational Credits</h3>
                            <div className="text-7xl font-black tracking-tighter mb-10 leading-none">{rewards?.points || 0}</div>
                            <div className="py-2 px-4 bg-brand/10 rounded-full inline-block mb-10 border border-brand/20">
                                <span className="text-[8px] font-black text-brand uppercase tracking-widest">Growth Velocity: +50 BP/Trip</span>
                            </div>
                            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
                                Credits are synchronized across all connected fleet nodes and expire after 365 operational cycles.
                            </p>
                        </div>
                    </div>

                    {/* Achievement & Redemption Grid */}
                    <div className="lg:col-span-3 space-y-20">
                        {/* Status Badges */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-10 ml-2">Verification Badges</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                                {badges.map((badge, i) => {
                                    const unlocked = (rewards?.badges || []).includes(badge.title);
                                    return (
                                        <div key={i} className={`p-8 rounded-[3rem] text-center border-2 transition-all relative overflow-hidden group ${
                                            unlocked ? 'bg-white border-brand soft-shadow' : 'bg-slate-50 border-transparent opacity-50'
                                        }`}>
                                            <div className={`w-16 h-16 rounded-[1.25rem] flex items-center justify-center mx-auto mb-6 transition-all ${
                                                unlocked ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'bg-slate-200 text-slate-400'
                                            }`}>
                                                {badge.icon}
                                            </div>
                                            <h4 className="font-black text-slate-900 mb-2 leading-none">{badge.title}</h4>
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-tight">{badge.desc}</p>
                                            {!unlocked && (
                                                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col items-center">
                                                    <span className="text-[8px] font-black text-brand uppercase tracking-widest italic">{badge.trips - (rewards?.total_trips || 0)} Units Remaining</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Inventory Redemption */}
                        <section>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-10 ml-2">Redemption Modules</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {coupons.map((coupon, i) => {
                                    const canAfford = (rewards?.points || 0) >= coupon.points_required;
                                    return (
                                        <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 soft-shadow flex flex-col justify-between group transition-all hover:border-brand/20">
                                            <div className="mb-10">
                                                <div className="bg-brand/5 text-brand w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand group-hover:text-white transition-all">
                                                     <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
                                                </div>
                                                <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">{coupon.title}</h3>
                                                <div className="flex items-center gap-2 mb-4">
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Protocol:</span>
                                                    <span className="font-black text-[10px] text-brand bg-brand/5 px-2 py-1 rounded-lg border border-brand/10">{coupon.code}</span>
                                                </div>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{coupon.points_required} Credits Required</p>
                                            </div>
                                            <button
                                                disabled={!canAfford || redeeming === coupon.id}
                                                onClick={() => handleRedeem(coupon.id)}
                                                className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                                                    canAfford
                                                    ? 'bg-slate-900 text-white hover:bg-brand shadow-xl'
                                                    : 'bg-slate-50 text-slate-300 cursor-not-allowed'
                                                }`}
                                            >
                                                {redeeming === coupon.id ? "Processing..." : "Execute Redemption"}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Rewards;
