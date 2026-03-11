import React from 'react';
import { useNavigate } from 'react-router-dom';

const BusCard = ({ bus, date }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-surface rounded-3xl p-8 border border-slate-100/60 hover:premium-shadow transition-all group relative overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                
                {/* Operator Info */}
                <div className="flex-shrink-0 min-w-[200px]">
                    <h3 className="text-xl font-black text-slate-900 mb-2 truncate">{bus.bus_name}</h3>
                    <div className="flex items-center gap-2">
                        <span className="px-2 py-1 rounded-md bg-brand/5 text-brand text-[10px] font-black uppercase tracking-wider">
                            {bus.bus_type}
                        </span>
                        <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-1 rounded-md">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            <span className="text-xs font-black">{bus.rating}</span>
                        </div>
                    </div>
                </div>

                {/* Journey Timeline */}
                <div className="flex-grow flex items-center justify-between gap-6 w-full max-w-xl">
                    <div className="text-left">
                        <p className="text-2xl font-black text-slate-900">{bus.departure_time}</p>
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">{bus.source}</p>
                    </div>

                    <div className="flex flex-col items-center flex-grow">
                        <div className="text-[10px] font-bold text-text-muted mb-3 flex items-center gap-2">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {bus.duration}
                        </div>
                        <div className="relative w-full h-[1px] bg-slate-200">
                            <div className="absolute -top-[3px] left-0 w-1.5 h-1.5 rounded-full bg-brand"></div>
                            <div className="absolute -top-[3px] right-0 w-1.5 h-1.5 rounded-full border border-slate-300 bg-white"></div>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-2xl font-black text-slate-900">{bus.arrival_time}</p>
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">{bus.destination}</p>
                    </div>
                </div>

                {/* Price & Action */}
                <div className="flex-shrink-0 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4 w-full lg:w-auto pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-10">
                    <div className="text-left lg:text-right">
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Total Fare</p>
                        <p className="text-3xl font-black text-slate-900 leading-none mt-1">₹{bus.price}</p>
                    </div>
                    
                    <button
                        onClick={() => navigate(`/seat-selection/${bus.id}?date=${date}`)}
                        className="px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-black text-sm tracking-tight hover:bg-brand transition-all shadow-xl shadow-slate-200"
                    >
                        Book Now
                    </button>
                </div>
            </div>
            
            {/* Availability Indicator */}
            <div className="mt-6 flex items-center gap-2">
                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                    {bus.available_seats} Luxury Seats Available
                </span>
            </div>
        </div>
    );
};

export default BusCard;
