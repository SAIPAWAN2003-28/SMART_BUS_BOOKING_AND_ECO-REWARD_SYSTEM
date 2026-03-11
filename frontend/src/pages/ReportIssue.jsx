import React, { useState, useEffect } from 'react';
import { bookingService, issueService } from '../services/api';

const ReportIssue = () => {
    const [bookings, setBookings] = useState([]);
    const [formData, setFormData] = useState({
        booking_id: '',
        issue_type: 'Bus Delay',
        description: '',
        image: null
    });
    const [myIssues, setMyIssues] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [bookingsRes, issuesRes] = await Promise.all([
                bookingService.getMyBookings(),
                issueService.getMyIssues()
            ]);
            setBookings(bookingsRes.data.bookings || []);
            setMyIssues(issuesRes.data.issues || []);
        } catch (err) {
            console.error('Failed to fetch data', err);
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            setFormData({ ...formData, image: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('booking_id', formData.booking_id);
        data.append('issue_type', formData.issue_type);
        data.append('description', formData.description);
        if (formData.image) data.append('image', formData.image);

        try {
            await issueService.report(data);
            alert('Analytical anomaly reported. Our support nodes are investigating.');
            setFormData({
                booking_id: '',
                issue_type: 'Bus Delay',
                description: '',
                image: null
            });
            fetchData();
        } catch (err) {
            alert('Communication failure. Please re-submit report.');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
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
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Support Console</span>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">Operational Feedback</h1>
                    <p className="text-sm font-bold text-text-muted max-w-2xl">Identify and report logistical discrepancies or service anomalies. Our dispatchers will resolve them immediately.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Report Form Module */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-[3.5rem] p-10 lg:p-16 border border-slate-100 soft-shadow relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32"></div>

                            <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Journey Reference</label>
                                        <div className="relative">
                                            <select
                                                name="booking_id" required
                                                value={formData.booking_id} onChange={handleChange}
                                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand/10 focus:border-brand font-black text-slate-900 appearance-none transition-all"
                                            >
                                                <option value="">Select ID</option>
                                                {bookings.map(b => (
                                                    <option key={b.booking_id} value={b.booking_id}>
                                                        {b.booking_id} | {b.source} ➔ {b.destination}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Anomaly Type</label>
                                        <div className="relative">
                                            <select
                                                name="issue_type" required
                                                value={formData.issue_type} onChange={handleChange}
                                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand/10 focus:border-brand font-black text-slate-900 appearance-none transition-all"
                                            >
                                                {['Bus Delay', 'Seat Issue', 'Driver Behavior', 'Safety Concern', 'Other'].map(type => (
                                                    <option key={type} value={type}>{type}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Situation Description</label>
                                    <textarea
                                        name="description" required rows="5"
                                        value={formData.description} onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-6 focus:ring-2 focus:ring-brand/10 focus:border-brand font-bold text-slate-700 placeholder:text-slate-300 transition-all resize-none"
                                        placeholder="Detailed log of the service anomaly..."
                                    ></textarea>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Visual Verification (Optional)</label>
                                    <div className="relative group">
                                        <input
                                            type="file" name="image" onChange={handleChange}
                                            className="hidden" id="file-upload"
                                        />
                                        <label
                                            htmlFor="file-upload"
                                            className="flex flex-col items-center justify-center border-2 border-dashed border-slate-100 bg-slate-50 rounded-[2.5rem] py-16 cursor-pointer group-hover:bg-white group-hover:border-brand transition-all border-spacing-8"
                                        >
                                            {formData.image ? (
                                                <div className="flex flex-col items-center gap-4">
                                                    <div className="w-16 h-16 bg-brand text-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20">
                                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                                    </div>
                                                    <span className="text-xs font-black text-brand uppercase tracking-widest">{formData.image.name}</span>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center text-slate-300 group-hover:text-brand transition-colors">
                                                    <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Upload Protocol Data</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>

                                <button
                                    type="submit" disabled={loading}
                                    className="w-full bg-slate-900 border border-slate-800 text-white py-6 rounded-2xl font-black text-[12px] uppercase tracking-[0.3em] shadow-2xl hover:bg-brand hover:border-brand transition-all transform active:scale-[0.98] disabled:opacity-50"
                                >
                                    {loading ? 'Transmitting...' : 'Submit Operational Log'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Archive of Reports */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Support Archives</h3>
                            <span className="bg-slate-100 text-[8px] font-black text-slate-500 py-1 px-3 rounded-full uppercase tracking-widest">{myIssues.length} Logs</span>
                        </div>

                        {myIssues.length > 0 ? (
                            <div className="space-y-4">
                                {myIssues.map(issue => (
                                    <div key={issue.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 soft-shadow relative overflow-hidden group hover:border-brand/20 transition-all">
                                        <div className={`absolute top-0 left-0 w-2 h-full ${issue.status === 'resolved' ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>

                                        <div className="pl-2">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 group-hover:text-brand group-hover:bg-brand/5 group-hover:border-brand/10 transition-all">
                                                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                                </div>
                                                <span className={`text-[8px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg border ${
                                                    issue.status === 'resolved'
                                                        ? 'bg-emerald-50/50 text-emerald-600 border-emerald-100'
                                                        : 'bg-amber-50/50 text-amber-600 border-amber-100'
                                                }`}>
                                                    {issue.status === 'resolved' ? 'ARCHIVED' : 'ACTIVE'}
                                                </span>
                                            </div>

                                            <div className="mb-6">
                                                <h4 className="text-[10px] font-black text-brand uppercase tracking-widest mb-2">{issue.issue_type}</h4>
                                                <p className="text-xs font-bold text-slate-600 leading-relaxed line-clamp-3">{issue.description}</p>
                                            </div>

                                            <div className="flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest border-t border-slate-50 pt-4">
                                                <span>Ref: {issue.booking_id}</span>
                                                <span className="tabular-nums">{issue.created_at ? new Date(issue.created_at).toLocaleDateString() : 'N/A'}</span>
                                            </div>

                                            {issue.status === 'resolved' && issue.admin_response && (
                                                <div className="mt-6 bg-emerald-50/30 border border-emerald-50 rounded-2xl p-4">
                                                    <p className="text-[8px] font-black text-emerald-600 uppercase tracking-widest mb-1.5 leading-none">Dispatcher Response</p>
                                                    <p className="text-[10px] font-bold text-emerald-800 leading-relaxed italic">"{issue.admin_response}"</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-slate-50 rounded-[2.5rem] p-12 text-center border-2 border-dashed border-slate-200">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200 shadow-sm">
                                     <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">System status: Optimal. <br/> No service anomalies logged.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ReportIssue;
