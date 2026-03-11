import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { bookingService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Payment = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [method, setMethod] = useState('UPI');
    const [loading, setLoading] = useState(false);

    if (!state) return <div className="p-20 text-center font-bold italic">No active booking found.</div>;

    const handlePayment = async () => {
        setLoading(true);
        try {
            const res = await bookingService.book({
                bus_id: state.bus.id,
                seat_numbers: state.selectedSeats,
                travel_date: state.travelDate,
                payment_method: method
            });

            setTimeout(() => {
                const bookingId = res.data.id;
                navigate('/thank-you', {
                    state: {
                        bookingId,
                        bus: state.bus,
                        selectedSeats: state.selectedSeats,
                        travelDate: state.travelDate,
                        finalPrice: state.finalPrice,
                        paymentMethod: method
                    }
                });
            }, 1000);
        } catch (err) {
            alert('Payment failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-16 px-6 fade-in">
            <div className="container mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Payment Methods */}
                <div className="space-y-8">
                    <h2 className="text-3xl font-black text-accent tracking-tighter">Choose Payment Method</h2>

                    <div className="space-y-4">
                        {[
                            { id: 'UPI', title: 'UPI (GPay, PhonePe, Paytm)', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                            { id: 'Card', title: 'Debit / Credit Card', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
                            { id: 'Net Banking', title: 'Net Banking', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-10V4m0 10V4m-2 4h4m-4 8h4m-4 4h4' }
                        ].map(item => (
                            <button
                                key={item.id}
                                onClick={() => setMethod(item.id)}
                                className={`w-full flex items-center p-6 rounded-3xl border-2 transition-all gap-4 text-left ${method === item.id ? 'border-primary bg-primary/5 shadow-lg' : 'border-gray-100 bg-white hover:border-primary/20 hover:shadow-sm'
                                    }`}
                            >
                                <div className={`p-3 rounded-2xl ${method === item.id ? 'bg-primary text-white' : 'bg-gray-100 text-accent'}`}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
                                </div>
                                <div>
                                    <h4 className={`font-black uppercase tracking-wider text-xs ${method === item.id ? 'text-primary' : 'text-accent opacity-50'}`}>{item.id}</h4>
                                    <p className="font-bold text-accent">{item.title}</p>
                                </div>
                                {method === item.id && (
                                    <div className="ml-auto">
                                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="bg-amber-50 p-6 rounded-3xl border border-amber-200">
                        <h4 className="text-amber-800 font-black text-sm uppercase tracking-widest mb-2 italic">Secure Payment Notice</h4>
                        <p className="text-xs text-amber-700 font-medium leading-relaxed">
                            Your transaction is encrypted with 256-bit SSL. Do not refresh or go back during the payment process.
                        </p>
                    </div>
                </div>

                {/* Order Sidebar */}
                <div>
                    <div className="bg-accent text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary rounded-full blur-[80px] opacity-20 -mr-24 -mb-24"></div>

                        <h3 className="text-2xl font-black mb-10 relative z-10">Order Total</h3>

                        <div className="space-y-6 mb-10 relative z-10">
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Bus Trip</span>
                                <span className="font-bold text-sm text-right">{state.bus.bus_name}</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Departure</span>
                                <span className="font-bold text-sm text-right">{state.bus.departure_time}</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Passenger x {state.selectedSeats.length}</span>
                                <span className="font-bold text-sm text-right">₹{state.bus.price * state.selectedSeats.length}</span>
                            </div>
                            <div className="flex justify-between items-center pt-8">
                                <span className="font-black text-primary text-lg uppercase tracking-widest leading-none">Total</span>
                                <span className="text-4xl font-black text-white leading-none tracking-tight">₹{state.finalPrice}</span>
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            onClick={handlePayment}
                            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all transform active:scale-[0.98] disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="flex items-center justify-center space-x-3">
                                    <div className="spinner w-5 h-5 border-2 border-primary border-t-white"></div>
                                    <span>Processing...</span>
                                </div>
                            ) : `PAY ₹${state.finalPrice}`}
                        </button>

                        <p className="text-center text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-8">
                            Safe & Encrypted Checkout
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
