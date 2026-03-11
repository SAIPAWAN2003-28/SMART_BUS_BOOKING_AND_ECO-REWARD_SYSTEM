import React, { useState, useEffect } from 'react';
import { analyticsService } from '../services/api';
import { TripsChart, CarbonChart, RoutesChart } from '../components/AnalyticsCharts';

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await analyticsService.getStats();
                setData(res.data);
            } catch (err) {
                console.error('Error fetching analytics:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-base">
            <div className="spinner border-brand"></div>
        </div>
    );

    if (!data) return (
        <div className="min-h-screen flex items-center justify-center bg-base">
            <p className="font-bold text-slate-400">Logistics data unavailable</p>
        </div>
    );

    return (
        <div className="bg-base min-h-screen py-16 px-6 fade-in">
            <div className="container mx-auto max-w-7xl">
                {/* Header Context */}
                <div className="mb-16">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-[2px] bg-brand"></span>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Analytics Hub</span>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">Travel Intelligence</h1>
                    <p className="text-sm font-bold text-text-muted max-w-2xl">High-fidelity visualization of your travel metrics, ecological footprint, and fleet utilization patterns.</p>
                </div>

                {/* High-Fidelity Bento Grid for Intelligence Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[120px]">
                    
                    {/* Bento Cell 1: Primary Yield Matrix (Large Focus) */}
                    <div className="md:col-span-8 md:row-span-4 bg-white p-12 rounded-[3.5rem] border border-slate-100 soft-shadow flex flex-col justify-between group">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                            <div>
                                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Velocity Mapping</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Monthly Journey Volume</p>
                            </div>
                            <div className="flex items-center gap-4 bg-slate-50 px-8 py-4 rounded-3xl border border-slate-100">
                                <div className="text-right">
                                    <div className="text-3xl font-black text-brand tabular-nums leading-none">{data.total_trips}</div>
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Aggregate Trips</div>
                                </div>
                                <div className="w-[1px] h-10 bg-slate-200"></div>
                                <div className="w-10 h-10 bg-brand/10 text-brand rounded-xl flex items-center justify-center">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                                </div>
                            </div>
                        </div>
                        <div className="flex-grow w-full min-h-[300px]">
                            <TripsChart labels={data.monthly_labels} data={data.trips_per_month} />
                        </div>
                    </div>

                    {/* Bento Cell 2: Ecological Sustainability Hub (Compact Wide) */}
                    <div className="md:col-span-4 md:row-span-4 bg-slate-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl flex flex-col items-center justify-between text-center group">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-emerald-500/20 transition-all"></div>
                        <div className="relative z-10 w-full flex flex-col items-center">
                            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-[1.5rem] flex items-center justify-center mb-6 relative">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                            </div>
                            <h3 className="text-2xl font-black mb-1 italic">Eco Alpha</h3>
                            <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-8">Carbon Offset Index</p>
                        </div>
                        
                        <div className="relative z-10 w-full flex justify-center py-4">
                            <div className="transform scale-125">
                                <CarbonChart saved={data.carbon_saved_kg} />
                            </div>
                        </div>

                        <div className="w-full pt-8 border-t border-white/5 relative z-10">
                            <p className="text-xs font-bold text-slate-400 leading-relaxed">
                                Logistical optimization offset <span className="text-white font-black">{data.carbon_saved_kg}kg</span> of CO₂ emissions. High efficiency travel confirmed.
                            </p>
                        </div>
                    </div>

                    {/* Bento Cell 3: Fleet Nodes / Popularity (Tall) */}
                    <div className="md:col-span-4 md:row-span-4 bg-white p-12 rounded-[3.5rem] border border-slate-100 soft-shadow flex flex-col">
                        <div className="mb-10">
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Fleet Nodes</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Route Utilization Data</p>
                        </div>
                        <div className="flex-grow">
                            {data.popular_routes?.length > 0 ? (
                                <RoutesChart routes={data.popular_routes} />
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-100">
                                     <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 7m0 10V7m0 0l-6-3" /></svg>
                                     <span className="text-[9px] font-black uppercase tracking-[0.3em] italic">Routing Data Null</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bento Cell 4: Behavioral Insights (Wide Multi-panel) */}
                    <div className="md:col-span-8 md:row-span-4 bg-brand rounded-[3.5rem] py-12 px-14 text-white shadow-xl shadow-brand/20 relative overflow-hidden flex flex-col md:flex-row items-center gap-16 group">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/40 to-transparent"></div>
                        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-all"></div>
                        
                        <div className="relative z-10 flex-grow">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                </div>
                                <h3 className="text-3xl font-black tracking-tighter italic">Behavioral Matrix</h3>
                            </div>
                            
                            <p className="text-white/70 text-sm font-bold mb-10 max-w-sm leading-relaxed">
                                Analytics identify preference for <span className="text-white underline underline-offset-8 decoration-white/30 decoration-2">{data.preferred_days[0]?.day || 'Specified Nodes'}</span> during peak operational cycles.
                            </p>

                            <div className="space-y-6">
                                {data.preferred_days.slice(0, 3).map((d, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-end text-[9px] font-black uppercase tracking-[0.2em] mb-3">
                                            <span className="text-white/80">{d.day} Sector</span>
                                            <span className="text-white/40">{d.count} Cycles</span>
                                        </div>
                                        <div className="w-full bg-white/10 h-[6px] rounded-full overflow-hidden">
                                            <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${(d.count / (data.total_trips || 1)) * 100}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative z-10 w-full md:w-72 bg-white/10 backdrop-blur-xl rounded-[3rem] p-10 border border-white/20 flex flex-col items-center justify-center transform group-hover:scale-105 transition-all">
                            <div className="text-6xl font-black text-white mb-2 tabular-nums tracking-tighter">{data.total_distance_km}</div>
                            <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em] mb-10 text-center">KM Navigated</p>
                            
                            <div className="w-20 h-20 bg-white shadow-2xl shadow-brand-dark/20 rounded-[2rem] flex items-center justify-center text-brand">
                                 <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0014 4.01V4a10.003 10.003 0 00-7 3.292" /></svg>
                            </div>
                            <div className="mt-8 text-[10px] font-black text-white uppercase tracking-[0.2em] text-center leading-relaxed">Strategic Voyager Status: <br/><span className="text-white/50">Verified operational</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
