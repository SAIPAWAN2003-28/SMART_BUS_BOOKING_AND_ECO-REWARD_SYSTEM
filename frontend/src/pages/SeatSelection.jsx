import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { busService } from '../services/api';

const SeatSelection = () => {
    const { busId } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const date = searchParams.get('date') || '';

    const [bus, setBus] = useState(null);
    const [seats, setSeats] = useState([]);
    const [seatFilter, setSeatFilter] = useState('All');
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [seatToSelect, setSeatToSelect] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [busRes, seatsRes] = await Promise.all([
                    busService.getById(busId),
                    busService.getSeats(busId, date)
                ]);
                setBus(busRes.data.bus);
                setSeats(seatsRes.data.seats);
            } catch (err) {
                console.error('Failed to fetch seat data', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [busId, date]);

    const toggleSeat = (seatNum, isBooked) => {
        if (isBooked) return;
        if (selectedSeats.some(s => s.number === seatNum)) {
            setSelectedSeats(selectedSeats.filter(s => s.number !== seatNum));
        } else {
            if (selectedSeats.length >= 6) {
                alert('Max 6 seats can be booked at once.');
                return;
            }
            setSeatToSelect(seatNum);
        }
    };

    const confirmSeatSelection = (gender) => {
        setSelectedSeats([...selectedSeats, { number: seatToSelect, gender }]);
        setSeatToSelect(null);
    };

    const handleProceed = () => {
        if (selectedSeats.length === 0) return;
        navigate('/booking-summary', {
            state: {
                bus,
                selectedSeats,
                travelDate: date,
                totalPrice: bus.price * selectedSeats.length
            }
        });
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-base">
            <div className="spinner border-brand"></div>
        </div>
    );

    return (
        <div className="bg-base min-h-screen py-16 px-6 fade-in">
            <div className="container mx-auto max-w-7xl">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Link to="/search" className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            </Link>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Selection Phase</span>
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-4">Choose Your Seats</h1>
                        <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-text-muted">
                            <span className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg border border-slate-100 text-slate-900">
                                <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <span>{bus?.source}</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                            <span>{bus?.destination}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 bg-white p-3 rounded-2xl border border-slate-100 soft-shadow">
                        <div className="flex items-center gap-2">
                             <div className="w-4 h-4 bg-white border-2 border-slate-200 rounded-md"></div>
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <div className="w-4 h-4 bg-slate-100 rounded-md border-2 border-slate-100"></div>
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Booked</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <div className="w-4 h-4 bg-brand rounded-md"></div>
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Seat Map Layout */}
                    <div className="lg:col-span-8 bg-white rounded-[3rem] p-8 lg:p-16 border border-slate-100 soft-shadow">
                        <div className="flex justify-center mb-12">
                             <div className="inline-flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                                {['All', 'Sleeper', 'Seater'].map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setSeatFilter(type)}
                                        className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all ${
                                            seatFilter === type 
                                            ? 'bg-white text-brand shadow-sm border border-slate-100' 
                                            : 'text-slate-400 hover:text-slate-600'
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                             </div>
                        </div>

                        <div className="max-w-md mx-auto relative bg-slate-50/50 rounded-[4rem] p-10 lg:p-16 border-2 border-dashed border-slate-200">
                            {/* Dashboard & Steering */}
                            <div className="flex justify-end mb-16">
                                <div className="w-14 h-14 bg-slate-200/50 rounded-2xl flex items-center justify-center">
                                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                            </div>

                            {/* Deck Grid */}
                            <div className="grid grid-cols-4 gap-4 px-4">
                                {seats.map((seat, i) => {
                                    const isSelected = selectedSeats.some(s => s.number === seat.seat_number);
                                    if (seatFilter !== 'All' && seat.seat_type !== seatFilter) {
                                        return <div key={seat.seat_number} className="w-full aspect-square opacity-0"></div>;
                                    }

                                    return (
                                        <React.Fragment key={seat.seat_number}>
                                            <button
                                                disabled={seat.is_booked}
                                                onClick={() => toggleSeat(seat.seat_number, seat.is_booked)}
                                                className={`group relative w-full aspect-square rounded-2xl text-[10px] font-black transition-all transform active:scale-95 ${
                                                    seat.is_booked
                                                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                                    : isSelected
                                                        ? 'bg-brand text-white shadow-xl shadow-brand/20 scale-110 z-10'
                                                        : 'bg-white border-2 border-slate-100 hover:border-brand/30 text-slate-600 hover:text-brand'
                                                }`}
                                            >
                                                {seat.seat_number}
                                                {!seat.is_booked && !isSelected && (
                                                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                                                )}
                                            </button>
                                            {/* Walking Aisle Spacer */}
                                            {(i + 1) % 4 === 2 && <div className="w-full"></div>}
                                        </React.Fragment>
                                    );
                                })}
                            </div>

                            <div className="mt-16 text-center">
                                <div className="inline-block px-6 py-2 bg-slate-100 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest">Rear Exit</div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Control Panel */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-brand/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                             
                             <h3 className="text-2xl font-black mb-8 relative z-10">Journey Summary</h3>
                             
                             <div className="space-y-8 relative z-10">
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Fleet Units</p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedSeats.length > 0 ? (
                                            selectedSeats.map(s => (
                                                <div key={s.number} className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 flex items-center gap-3">
                                                    <span className="text-sm font-black text-brand">#{s.number}</span>
                                                    <span className="text-[10px] font-bold text-slate-300 uppercase">{s.gender}</span>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-sm font-medium text-slate-500 italic">No seats selected yet</p>
                                        )}
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/10">
                                    <div className="flex justify-between items-end mb-8">
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Payable</p>
                                            <div className="text-5xl font-black tabular-nums">₹{bus?.price * selectedSeats.length}</div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-bold text-brand">{selectedSeats.length} Units</p>
                                        </div>
                                    </div>

                                    <button
                                        disabled={selectedSeats.length === 0}
                                        onClick={handleProceed}
                                        className="w-full bg-brand text-white py-5 rounded-[1.5rem] font-black text-lg transition-all transform active:scale-95 disabled:opacity-20 hover:bg-brand-dark shadow-xl hover:shadow-brand/20"
                                    >
                                        Secure Booking
                                    </button>
                                </div>
                             </div>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 flex items-start gap-4">
                            <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            </div>
                            <div>
                                <h4 className="text-sm font-black text-slate-900 mb-1">Travel Advisory</h4>
                                <p className="text-xs font-medium text-slate-500 leading-relaxed">Bookings are non-transferable. Please ensure passenger details match valid government IDs.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Gender Selection Overlay */}
            {seatToSelect && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-6 fade-in">
                    <div className="bg-white rounded-[2.5rem] p-12 max-w-sm w-full relative soft-shadow">
                        <button onClick={() => setSeatToSelect(null)} className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <div className="w-16 h-16 bg-brand/5 text-brand rounded-2xl flex items-center justify-center mb-8">
                             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">Identify Passenger</h3>
                        <p className="text-slate-500 text-sm font-medium mb-10">Select gender for seat unit <span className="text-brand font-black">#{seatToSelect}</span></p>
                        
                        <div className="space-y-3">
                            {['Male', 'Female', 'Other'].map(gender => (
                                <button
                                    key={gender}
                                    onClick={() => confirmSeatSelection(gender)}
                                    className="w-full py-4 px-6 bg-slate-50 hover:bg-brand hover:text-white rounded-2xl text-slate-900 font-black text-sm transition-all text-left flex items-center justify-between group"
                                >
                                    {gender}
                                    <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SeatSelection;
