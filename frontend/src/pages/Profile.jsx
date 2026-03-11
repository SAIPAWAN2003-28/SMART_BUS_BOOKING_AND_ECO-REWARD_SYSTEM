import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService, bookingService } from '../services/api';

const Profile = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || ''
    });
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState('profile');

    // Bookings
    const [bookings, setBookings] = useState([]);
    const [bookingsLoading, setBookingsLoading] = useState(false);
    const [modifyBooking, setModifyBooking] = useState(null);
    const [modifyForm, setModifyForm] = useState({ travel_date: '', seat_numbers: '' });
    const [modifyMsg, setModifyMsg] = useState('');

    useEffect(() => {
        if (activeTab === 'bookings') loadBookings();
    }, [activeTab]);

    const loadBookings = async () => {
        setBookingsLoading(true);
        try {
            const res = await bookingService.getMyBookings();
            setBookings(res.data.bookings || []);
        } catch { setBookings([]); }
        finally { setBookingsLoading(false); }
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');
        try {
            await authService.updateProfile(formData);
            setMessage('Profile updated successfully!');
        } catch {
            setMessage('Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    const openModify = (booking) => {
        setModifyBooking(booking);
        setModifyForm({ travel_date: booking.travel_date, seat_numbers: booking.seat_numbers?.join(', ') || '' });
        setModifyMsg('');
    };

    const submitModify = async (e) => {
        e.preventDefault();
        setModifyMsg('');
        try {
            await bookingService.modifyBooking(modifyBooking.id, {
                travel_date: modifyForm.travel_date,
                seat_numbers: modifyForm.seat_numbers.split(',').map(s => s.trim()).filter(Boolean)
            });
            setModifyMsg('✅ Booking updated successfully!');
            await loadBookings();
            setTimeout(() => setModifyBooking(null), 1500);
        } catch {
            setModifyMsg('❌ Update failed. Please try again.');
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm('Cancel this booking? This action cannot be undone.')) return;
        try {
            await bookingService.cancelBooking(id);
            setBookings(bookings.filter(b => b.id !== id));
        } catch {
            alert('Cancellation failed.');
        }
    };

    return (
        <div className="bg-base min-h-screen py-16 px-6 fade-in">
            <div className="container mx-auto max-w-4xl">
                
                {/* Profile Header */}
                <div className="bg-white rounded-[3rem] p-10 lg:p-16 border border-slate-100 soft-shadow mb-12 flex flex-col md:flex-row items-center gap-10">
                    <div className="relative group">
                        <div className="w-32 h-32 bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-5xl text-white font-black shadow-2xl relative z-10 overflow-hidden">
                             <div className="absolute inset-0 bg-brand/20 blur-xl"></div>
                             {user?.name?.charAt(0)}
                        </div>
                        <div className="absolute -inset-4 bg-brand/5 rounded-[3rem] scale-95 group-hover:scale-100 transition-transform"></div>
                    </div>
                    <div className="text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/5 rounded-full text-[10px] font-black text-brand uppercase tracking-widest mb-4">
                             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                             Verified Elite Status
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-2">{user?.name}</h1>
                        <p className="text-sm font-bold text-text-muted">Archives initialized {user?.created_at ? new Date(user.created_at).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : 'N/A'}</p>
                    </div>
                </div>

                {/* Navigation Nodes */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white p-1.5 rounded-2xl border border-slate-100 soft-shadow flex gap-2">
                        {[
                            { id: 'profile', label: 'Identity Matrix', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
                            { id: 'bookings', label: 'Travel Archives', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg> }
                        ].map(t => (
                            <button
                                key={t.id}
                                onClick={() => setActiveTab(t.id)}
                                className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-3 ${
                                    activeTab === t.id 
                                    ? 'bg-slate-900 text-white shadow-xl' 
                                    : 'text-slate-400 hover:text-slate-900'
                                }`}
                            >
                                {t.icon}
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Matrix */}
                {activeTab === 'profile' ? (
                    <div className="bg-white rounded-[3rem] p-10 lg:p-16 border border-slate-100 soft-shadow fade-in">
                        {message && (
                            <div className={`p-6 rounded-2xl mb-12 font-black text-sm text-center tracking-tight transition-all ${
                                message.includes('success') ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'
                            }`}>
                                {message}
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Account Holder</label>
                                    <div className="relative group">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        </span>
                                        <input type="text" name="name" value={formData.name} onChange={handleChange}
                                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-6 py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Protocol</label>
                                    <div className="relative group">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                        </span>
                                        <input type="text" name="phone" value={formData.phone} onChange={handleChange}
                                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-6 py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all" />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Network Identity</label>
                                <div className="relative">
                                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </span>
                                    <input type="email" value={formData.email} disabled
                                        className="w-full bg-slate-100/50 border border-slate-100 rounded-2xl pl-14 pr-6 py-5 text-sm font-bold text-slate-400 cursor-not-allowed" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Geographical Node</label>
                                <textarea name="address" value={formData.address} onChange={handleChange} rows="3"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all resize-none" />
                            </div>
                            <button type="submit" disabled={saving} className="button-premium w-full py-5 text-lg shadow-xl shadow-brand/20">
                                {saving ? "Synchronizing..." : "Update Infrastructure"}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="space-y-6 fade-in">
                        {bookingsLoading ? (
                            <div className="flex justify-center py-32"><div className="spinner border-brand"></div></div>
                        ) : bookings.length === 0 ? (
                            <div className="bg-white rounded-[3rem] p-24 text-center border border-slate-100 soft-shadow">
                                <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4">No active archives</h3>
                                <p className="text-slate-500 font-medium mb-10">Your travel logs are currently vacant.</p>
                                <Link to="/search" className="button-premium">Initialize Fleet Search</Link>
                            </div>
                        ) : bookings.map(booking => (
                            <div key={booking.id} className="bg-white rounded-[2.5rem] p-8 lg:p-10 border border-slate-100 soft-shadow flex flex-wrap items-center justify-between group hover:border-brand/20 transition-all">
                                <div className="flex items-center gap-8">
                                    <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center text-white ${booking.status === 'confirmed' ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Archive #{booking.booking_id}</span>
                                            <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase ${booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <h4 className="text-2xl font-black text-slate-900 leading-none">{booking.bus_name}</h4>
                                        <p className="text-sm font-bold text-slate-500">{booking.source} → {booking.destination}</p>
                                        <div className="flex flex-wrap gap-4 mt-6">
                                            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                {booking.travel_date}
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                                Seats: {booking.seat_numbers?.join(', ')}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {booking.status === 'confirmed' && (
                                    <div className="flex gap-4 mt-8 lg:mt-0 w-full lg:w-auto">
                                        <button onClick={() => openModify(booking)} className="flex-1 lg:flex-none px-8 py-4 bg-slate-50 hover:bg-slate-900 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Modify Matrix</button>
                                        <button onClick={() => handleCancel(booking.id)} className="flex-1 lg:flex-none px-8 py-4 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Purge Logistics</button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Matrix Modification Console */}
            {modifyBooking && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-6 fade-in">
                    <div className="bg-white rounded-[3rem] p-12 max-w-md w-full relative soft-shadow border border-slate-100">
                        <button onClick={() => setModifyBooking(null)} className="absolute top-10 right-10 text-slate-300 hover:text-slate-900">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <h3 className="text-3xl font-black text-slate-900 mb-2 leading-none">Modifier Console</h3>
                        <p className="text-sm font-bold text-slate-400 mb-10 uppercase tracking-widest italic">Booking ID: {modifyBooking.booking_id}</p>
                        
                        <form onSubmit={submitModify} className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Archive Re-schedule</label>
                                <input type="date" value={modifyForm.travel_date} min={new Date().toISOString().split('T')[0]}
                                    onChange={e => setModifyForm({ ...modifyForm, travel_date: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fleet Unit Assignment</label>
                                <input type="text" value={modifyForm.seat_numbers}
                                    onChange={e => setModifyForm({ ...modifyForm, seat_numbers: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all"
                                />
                            </div>
                            {modifyMsg && <p className={`text-[10px] font-black text-center py-2 uppercase tracking-widest ${modifyMsg.startsWith('✅') ? 'text-emerald-600' : 'text-red-500'}`}>{modifyMsg}</p>}
                            <div className="flex gap-4 pt-4">
                                <button type="submit" className="button-premium flex-1 py-4">Commit</button>
                                <button type="button" onClick={() => setModifyBooking(null)} className="flex-1 py-4 px-6 bg-slate-50 hover:bg-slate-100 rounded-2xl text-slate-900 font-black text-[10px] uppercase tracking-widest transition-all">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
