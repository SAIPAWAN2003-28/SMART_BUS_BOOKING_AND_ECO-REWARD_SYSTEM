import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingSummary = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state) return <div className="p-20 text-center font-bold">Invalid session. Please search again.</div>;

    const { bus, selectedSeats, travelDate, totalPrice } = state;

    return (
        <div className="bg-gray-50 min-h-screen py-16 px-6 fade-in">
            <div className="container mx-auto max-w-2xl">
                <div className="bg-white rounded-[3rem] shadow-xl p-10 md:p-16 border border-gray-100 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20"></div>

                    <div className="text-center mb-12">
                        <h1 className="text-3xl font-black text-accent tracking-tighter mb-4">Confirm Booking</h1>
                        <p className="text-gray-400 font-medium italic">Please review your ticket details before proceeding to payment.</p>
                    </div>

                    <div className="space-y-8">
                        {/* Bus Info */}
                        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xl font-black text-accent leading-none mb-2">{bus.bus_name}</h3>
                                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{bus.bus_type}</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-primary font-black text-lg">₹{bus.price} / Seat</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8 py-6 border-t border-gray-200/50">
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Departure</p>
                                    <p className="font-bold text-accent">{bus.source}</p>
                                    <p className="text-sm font-black text-primary mt-1">{bus.departure_time}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Arrival</p>
                                    <p className="font-bold text-accent">{bus.destination}</p>
                                    <p className="text-sm font-black text-primary mt-1">{bus.arrival_time}</p>
                                </div>
                            </div>
                        </div>

                        {/* Travel Details */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-6 bg-white border border-gray-100 rounded-3xl text-center shadow-sm">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 text-primary">Travel Date</p>
                                <p className="text-lg font-black text-accent">{travelDate || 'Date Not Selected'}</p>
                            </div>
                            <div className="p-6 bg-white border border-gray-100 rounded-3xl text-center shadow-sm">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 text-primary">Seats Selected</p>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    {selectedSeats.map((s, idx) => (
                                        <span key={idx} className="bg-gray-100 text-accent font-bold px-3 py-1 rounded-full text-sm">
                                            {typeof s === 'object' ? `${s.number} (${s.gender?.charAt(0) || 'N/A'})` : s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Billing */}
                        <div className="pt-8 border-t-2 border-dashed border-gray-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">Ticket Total ({selectedSeats.length})</span>
                                <span className="font-black text-accent">₹{totalPrice}</span>
                            </div>
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">Service Fee</span>
                                <span className="font-black text-accent">₹45</span>
                            </div>
                            <div className="flex justify-between items-center py-6 bg-primary/5 px-8 rounded-2xl">
                                <span className="text-primary font-black uppercase tracking-widest text-base">Payable Amount</span>
                                <span className="text-3xl font-black text-primary">₹{totalPrice + 45}</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <button
                                onClick={() => window.history.back()}
                                className="flex-1 py-4 text-accent font-black text-sm uppercase tracking-widest hover:underline"
                            >
                                Go Back
                            </button>
                            <button
                                onClick={() => navigate('/payment', { state: { ...state, finalPrice: totalPrice + 45 } })}
                                className="flex-[2] bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all transform active:scale-[0.98]"
                            >
                                PROCEED TO PAY
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSummary;
