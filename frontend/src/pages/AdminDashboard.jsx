import React, { useState, useEffect } from 'react';
import { adminService, busService } from '../services/api';

const CITIES = ['Bangalore', 'Mysore', 'Chennai', 'Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Kolkata', 'Goa', 'Jaipur'];
const BUS_TYPES = ['AC Sleeper', 'Non-AC Sleeper', 'AC Seater', 'Non-AC Seater', 'Volvo Multi-Axle'];

const statCard = (label, value, color) => (
    <div className={`${color} rounded-3xl p-6`}>
        <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">{label}</p>
        <h3 className="text-3xl font-black">{value}</h3>
    </div>
);

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [issues, setIssues] = useState([]);
    const [buses, setBuses] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    // Per-issue resolution inputs (keyed by issue id)
    const [resolutionInputs, setResolutionInputs] = useState({});
    const [resolveMsg, setResolveMsg] = useState({});

    // Add Bus Form
    const [showAddBus, setShowAddBus] = useState(false);
    const [editBus, setEditBus] = useState(null);
    const [busForm, setBusForm] = useState({
        bus_name: '', bus_type: 'AC Sleeper', source: '', destination: '',
        departure_time: '', arrival_time: '', price: '', seats_available: '40',
        amenities: '', rating: '4.0'
    });
    const [busMsg, setBusMsg] = useState('');

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        try {
            const [usersRes, bookingsRes, issuesRes, busesRes, analyticsRes] = await Promise.all([
                adminService.getUsers(),
                adminService.getBookings(),
                adminService.getIssues(),
                adminService.getBuses(),
                adminService.getAnalytics()
            ]);
            setUsers(usersRes.data || []);
            setBookings(bookingsRes.data || []);
            setIssues(issuesRes.data || []);
            setBuses(busesRes.data || []);
            setAnalytics(analyticsRes.data || null);
        } catch (err) {
            console.error('Admin fetch error', err);
        } finally {
            setLoading(false);
        }
    };

    const handleBusFormChange = (e) => {
        setBusForm({ ...busForm, [e.target.name]: e.target.value });
    };

    const openAddBus = () => {
        setEditBus(null);
        setBusForm({ bus_name: '', bus_type: 'AC Sleeper', source: '', destination: '', departure_time: '', arrival_time: '', price: '', seats_available: '40', amenities: '', rating: '4.0' });
        setBusMsg('');
        setShowAddBus(true);
    };

    const openEditBus = (bus) => {
        setEditBus(bus);
        setBusForm({
            bus_name: bus.bus_name || '', bus_type: bus.bus_type || 'AC Sleeper',
            source: bus.source || '', destination: bus.destination || '',
            departure_time: bus.departure_time || '', arrival_time: bus.arrival_time || '',
            price: bus.price || '', seats_available: bus.seats_available || '40',
            amenities: (bus.amenities || []).join(', '), rating: bus.rating || '4.0'
        });
        setBusMsg('');
        setShowAddBus(true);
    };

    const handleBusSubmit = async (e) => {
        e.preventDefault();
        setBusMsg('');
        const payload = {
            ...busForm,
            price: Number(busForm.price),
            seats_available: Number(busForm.seats_available),
            rating: Number(busForm.rating),
            amenities: busForm.amenities.split(',').map(s => s.trim()).filter(Boolean)
        };
        try {
            if (editBus) {
                await adminService.updateBus(editBus.id, payload);
                setBusMsg('✅ Bus updated successfully!');
            } else {
                await adminService.createBus(payload);
                setBusMsg('✅ Bus added successfully!');
            }
            const busesRes = await adminService.getBuses();
            setBuses(busesRes.data || []);
            setTimeout(() => setShowAddBus(false), 1500);
        } catch (err) {
            setBusMsg('❌ Action failed. Please try again.');
        }
    };

    const handleDeleteBus = async (id) => {
        if (!window.confirm('Delete this bus?')) return;
        try {
            await adminService.deleteBus(id);
            setBuses(buses.filter(b => b.id !== id));
        } catch (err) {
            alert('Delete failed.');
        }
    };

    const handleResolveIssue = async (issueId, response) => {
        const resText = resolutionInputs[issueId] || '';
        if (!resText.trim()) {
            setResolveMsg(prev => ({ ...prev, [issueId]: '⚠️ Please type a resolution message first.' }));
            return;
        }
        try {
            await adminService.updateIssue(issueId, { status: 'resolved', admin_response: resText });
            // Update UI immediately without page refresh
            setIssues(prev => prev.map(i =>
                i.id === issueId
                    ? { ...i, status: 'resolved', admin_response: resText }
                    : i
            ));
            setResolveMsg(prev => ({ ...prev, [issueId]: '✅ Issue resolved successfully.' }));
            setResolutionInputs(prev => ({ ...prev, [issueId]: '' }));
        } catch (err) {
            setResolveMsg(prev => ({ ...prev, [issueId]: '❌ Failed to resolve. Try again.' }));
            console.error('Failed to resolve issue', err);
        }
    };

    const tabs = [
        { id: 'overview', label: '📊 Overview' },
        { id: 'buses', label: '🚌 Buses' },
        { id: 'bookings', label: '🎫 Bookings' },
        { id: 'users', label: '👥 Users' },
        { id: 'issues', label: '🛎️ Issues' },
    ];

    if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="spinner"></div></div>;

    return (
        <div className="bg-gray-50 min-h-screen pb-12 fade-in">
            {/* Header */}
            <div className="bg-accent text-white py-10 px-6 shadow-2xl">
                <div className="container mx-auto flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <p className="text-xs font-black uppercase tracking-widest text-white/50 mb-1">Admin Panel</p>
                        <h1 className="text-3xl font-black tracking-tight">Control Center</h1>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {tabs.map(t => (
                            <button
                                key={t.id}
                                onClick={() => setActiveTab(t.id)}
                                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === t.id ? 'bg-white text-accent shadow-lg' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 pt-8">
                {/* Overview Tab */}
                {activeTab === 'overview' && analytics && (
                    <div className="space-y-8 fade-in">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {statCard('Total Users', analytics.total_users ?? users.length, 'bg-blue-50 text-blue-700')}
                            {statCard('Total Bookings', analytics.total_bookings ?? bookings.length, 'bg-primary/10 text-primary')}
                            {statCard('Open Issues', analytics.open_issues ?? issues.length, 'bg-amber-50 text-amber-700')}
                            {statCard('Total Buses', buses.length, 'bg-green-50 text-green-700')}
                        </div>
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-black text-accent mb-6">Popular Routes</h2>
                            <div className="space-y-3">
                                {(analytics.popular_routes || []).map(r => (
                                    <div key={r.id} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
                                        <span className="font-bold text-accent">{r.route}</span>
                                        <div className="flex items-center gap-2">
                                            <div className="h-2 w-24 bg-gray-100 rounded-full">
                                                <div className="h-2 bg-primary rounded-full" style={{ width: `${Math.min(100, (r.count / 20) * 100)}%` }}></div>
                                            </div>
                                            <span className="text-sm font-black text-primary">{r.count} bookings</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Buses Tab */}
                {activeTab === 'buses' && (
                    <div className="fade-in space-y-5">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-black text-accent">{buses.length} Buses Registered</h2>
                            <button onClick={openAddBus} className="bg-primary text-white px-6 py-2.5 rounded-xl font-black text-sm shadow-md hover:bg-primary-dark transition-all">
                                + Add New Bus
                            </button>
                        </div>

                        {/* Add/Edit Bus Modal */}
                        {showAddBus && (
                            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                                <div className="bg-white rounded-3xl p-8 w-full max-w-xl shadow-2xl">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-black text-accent">{editBus ? 'Edit Bus' : 'Add New Bus'}</h3>
                                        <button onClick={() => setShowAddBus(false)} className="text-gray-400 hover:text-red-500 font-black text-xl">×</button>
                                    </div>
                                    <form onSubmit={handleBusSubmit} className="grid grid-cols-2 gap-4">
                                        {[
                                            { name: 'bus_name', label: 'Bus Name', colSpan: 2 },
                                            { name: 'departure_time', label: 'Departure Time' },
                                            { name: 'arrival_time', label: 'Arrival Time' },
                                            { name: 'price', label: 'Price (₹)', type: 'number' },
                                            { name: 'seats_available', label: 'Seats', type: 'number' },
                                            { name: 'rating', label: 'Rating (0–5)', type: 'number' },
                                        ].map(field => (
                                            <div key={field.name} className={field.colSpan === 2 ? 'col-span-2' : ''}>
                                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">{field.label}</label>
                                                <input
                                                    name={field.name} type={field.type || 'text'} required
                                                    value={busForm[field.name]} onChange={handleBusFormChange}
                                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 bg-gray-50"
                                                />
                                            </div>
                                        ))}
                                        <div>
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Source</label>
                                            <select name="source" required value={busForm.source} onChange={handleBusFormChange}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
                                                <option value="">Select</option>
                                                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Destination</label>
                                            <select name="destination" required value={busForm.destination} onChange={handleBusFormChange}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
                                                <option value="">Select</option>
                                                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Bus Type</label>
                                            <select name="bus_type" value={busForm.bus_type} onChange={handleBusFormChange}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
                                                {BUS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Amenities (comma-separated)</label>
                                            <input name="amenities" value={busForm.amenities} onChange={handleBusFormChange}
                                                placeholder="WiFi, AC, Water"
                                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20" />
                                        </div>
                                        {busMsg && <p className={`col-span-2 text-sm font-bold text-center py-2 ${busMsg.startsWith('✅') ? 'text-green-600' : 'text-red-500'}`}>{busMsg}</p>}
                                        <div className="col-span-2 flex gap-3 mt-2">
                                            <button type="submit" className="flex-1 bg-primary text-white py-3 rounded-2xl font-black shadow-lg hover:bg-primary-dark transition-all">
                                                {editBus ? 'Update Bus' : 'Add Bus'}
                                            </button>
                                            <button type="button" onClick={() => setShowAddBus(false)} className="flex-1 bg-gray-100 text-accent py-3 rounded-2xl font-black hover:bg-gray-200 transition-all">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {/* Buses Table */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-100">
                                        {['Bus Name', 'Type', 'Route', 'Departure', 'Price', 'Seats', 'Rating', 'Actions'].map(h => (
                                            <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {buses.length === 0 ? (
                                        <tr><td colSpan="8" className="px-6 py-10 text-center text-gray-400 font-bold italic">No buses found.</td></tr>
                                    ) : buses.map(bus => (
                                        <tr key={bus.id} className="hover:bg-gray-50/70 transition-colors">
                                            <td className="px-6 py-4 font-black text-accent whitespace-nowrap">{bus.bus_name}</td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-500">
                                                <span className="bg-primary/10 text-primary px-2 py-1 rounded-lg text-xs font-bold">{bus.bus_type}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-600 whitespace-nowrap">{bus.source} → {bus.destination}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{bus.departure_time}</td>
                                            <td className="px-6 py-4 font-black text-primary">₹{bus.price}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-500">{bus.seats_available}</td>
                                            <td className="px-6 py-4 font-bold text-amber-500">★ {bus.rating}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <button onClick={() => openEditBus(bus)} className="text-xs font-bold text-primary hover:underline">Edit</button>
                                                    <button onClick={() => handleDeleteBus(bus.id)} className="text-xs font-bold text-red-500 hover:underline">Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Bookings Tab */}
                {activeTab === 'bookings' && (
                    <div className="fade-in bg-white rounded-3xl border border-gray-100 shadow-sm overflow-x-auto">
                        <div className="px-8 py-6 border-b border-gray-50">
                            <h2 className="text-xl font-black text-accent">All Bookings ({bookings.length})</h2>
                        </div>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50">
                                    {['Booking ID', 'Bus', 'Route', 'Date', 'Seats', 'Amount', 'Status'].map(h => (
                                        <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {bookings.length === 0 ? (
                                    <tr><td colSpan="7" className="px-6 py-10 text-center text-gray-400 italic font-bold">No bookings yet.</td></tr>
                                ) : bookings.map((b, i) => (
                                    <tr key={b.id || i} className="hover:bg-gray-50/70 transition-colors">
                                        <td className="px-6 py-4 font-black text-accent">{b.booking_id || b.id}</td>
                                        <td className="px-6 py-4 font-bold text-sm text-gray-600">{b.bus_name || '—'}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-gray-500">{b.source} → {b.destination}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{b.travel_date}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{(b.seat_numbers || []).join(', ')}</td>
                                        <td className="px-6 py-4 font-black text-primary">₹{b.total_price}</td>
                                        <td className="px-6 py-4">
                                            <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${b.status === 'confirmed' ? 'bg-green-100 text-green-700' : b.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                                                {b.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="fade-in bg-white rounded-3xl border border-gray-100 shadow-sm overflow-x-auto">
                        <div className="px-8 py-6 border-b border-gray-50">
                            <h2 className="text-xl font-black text-accent">Registered Users ({users.length})</h2>
                        </div>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50">
                                    {['Name', 'Email', 'Phone', 'Role', 'Member Since', 'Status'].map(h => (
                                        <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {users.map((u, i) => (
                                    <tr key={u.id || i} className="hover:bg-gray-50/70 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center font-black text-sm">{u.name?.charAt(0)}</div>
                                                <span className="font-black text-accent">{u.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{u.email}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{u.phone || '—'}</td>
                                        <td className="px-6 py-4">
                                            <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${u.role === 'admin' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>{u.role}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-400">{u.member_since || '—'}</td>
                                        <td className="px-6 py-4 text-green-500 font-bold text-xs uppercase">Active</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Issues Tab */}
                {activeTab === 'issues' && (
                    <div className="fade-in space-y-4">
                        <h2 className="text-xl font-black text-accent">
                            Reported Issues ({issues.length})
                            {issues.filter(i => i.status === 'pending').length > 0 && (
                                <span className="ml-2 text-sm bg-amber-100 text-amber-700 px-2 py-0.5 rounded-lg font-bold">
                                    {issues.filter(i => i.status === 'pending').length} pending
                                </span>
                            )}
                        </h2>
                        {issues.length === 0 ? (
                            <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 text-gray-400 font-bold italic">No issues reported.</div>
                        ) : issues.map(issue => (
                            <div key={issue.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="shrink-0">
                                        <span className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-lg ${
                                            issue.status === 'resolved'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {issue.status === 'resolved' ? '✅ Resolved' : '⏳ Pending'}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                                            <h4 className="font-black text-accent text-lg">{issue.issue_type}</h4>
                                            <span className="text-xs text-gray-400 font-bold">{new Date(issue.created_at).toLocaleDateString('en-IN')}</span>
                                        </div>
                                        <div className="flex gap-4 text-xs font-bold text-gray-400 mb-3">
                                            <span>👤 {issue.passenger_name}</span>
                                            <span>🎫 Booking: {issue.booking_id}</span>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 mb-4">
                                            <p className="text-sm text-gray-600 leading-relaxed">{issue.description}</p>
                                        </div>

                                        {issue.status === 'resolved' ? (
                                            <div className="bg-green-50 border border-green-100 p-4 rounded-2xl">
                                                <p className="text-sm text-green-700 font-bold">✅ Admin Response: {issue.admin_response}</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                <div className="flex gap-3 max-w-xl">
                                                    <input
                                                        value={resolutionInputs[issue.id] || ''}
                                                        onChange={e => setResolutionInputs(prev => ({ ...prev, [issue.id]: e.target.value }))}
                                                        className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 bg-white"
                                                        placeholder="Type resolution message for the passenger..."
                                                    />
                                                    <button
                                                        onClick={() => handleResolveIssue(issue.id)}
                                                        className="bg-green-500 text-white px-5 py-2 rounded-xl font-black text-xs hover:bg-green-600 active:scale-95 transition-all whitespace-nowrap"
                                                    >
                                                        Resolve Issue
                                                    </button>
                                                </div>
                                                {resolveMsg[issue.id] && (
                                                    <p className={`text-xs font-bold ${resolveMsg[issue.id].startsWith('✅') ? 'text-green-600' : resolveMsg[issue.id].startsWith('⚠️') ? 'text-amber-600' : 'text-red-500'}`}>
                                                        {resolveMsg[issue.id]}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
