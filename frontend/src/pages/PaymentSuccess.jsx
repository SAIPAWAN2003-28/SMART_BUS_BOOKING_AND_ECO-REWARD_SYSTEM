import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const PaymentSuccess = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state) return <div className="p-20 text-center font-black">Something went wrong.</div>;

    const { booking, payment } = state;

    return (
        <div className="bg-gray-50 min-h-screen py-24 px-6 fade-in flex items-center justify-center">
            <div className="bg-white rounded-[4rem] shadow-2xl p-12 md:p-20 max-w-2xl w-full text-center border border-gray-100 relative overflow-hidden">
                {/* Confetti Decoration */}
                <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-primary animate-ping opacity-20"></div>
                <div className="absolute bottom-10 right-20 w-8 h-8 rounded-full bg-green-500 animate-pulse opacity-10"></div>
                <div className="absolute top-40 right-10 w-6 h-6 rounded-full bg-blue-500 rounded-lg opacity-10 blur-md"></div>

                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg shadow-green-100/50 scale-125">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                </div>

                <h1 className="text-4xl font-black text-accent tracking-tighter mb-4">Payment Successful!</h1>
                <p className="text-gray-500 font-medium mb-12">Your ticket has been confirmed. Get ready for your journey!</p>

                <div className="bg-gray-50 rounded-[2.5rem] p-10 border border-gray-100 text-left mb-12 relative">
                    <div className="flex justify-between items-start mb-10 border-b border-gray-200/50 pb-8">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Booking ID</p>
                            <h3 className="text-2xl font-black text-accent">{booking.booking_id}</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Confirmed</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-10">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bus Service</p>
                            <p className="font-bold text-accent text-sm">{booking.bus_name}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Date & Time</p>
                            <p className="font-bold text-accent text-sm">{booking.travel_date} • {booking.departure_time}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Seat Numbers</p>
                            <p className="font-bold text-accent text-sm">{booking.seat_numbers.join(', ')}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Transaction ID</p>
                            <p className="font-bold text-primary font-mono text-[10px] tracking-tight truncate">{payment.transaction_id}</p>
                        </div>
                    </div>

                    {/* Scalloped edge effect for ticket look */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-r border-gray-100 shadow-inner"></div>
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-l border-gray-100 shadow-inner"></div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/dashboard" className="flex-1 bg-accent text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all">
                        Go to Dashboard
                    </Link>
                    <Link to="/search" className="flex-1 border-2 border-primary text-primary py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-lg shadow-primary/10">
                        Book Another Trip
                    </Link>
                </div>

                <p className="mt-12 text-[10px] font-black text-primary uppercase tracking-widest border-t border-gray-50 pt-8 inline-block">
                    You earned 50 Reward Points for this trip!
                </p>
            </div>
        </div>
    );
};

export default PaymentSuccess;
