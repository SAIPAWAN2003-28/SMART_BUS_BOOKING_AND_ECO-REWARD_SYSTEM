import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { busService } from '../services/api';
import BusCard from '../components/BusCard';

const DEPARTURE_WINDOWS = [
    { label: 'Before 6 AM', from: 0, to: 6 },
    { label: '6 AM – 12 PM', from: 6, to: 12 },
    { label: '12 PM – 6 PM', from: 12, to: 18 },
    { label: 'After 6 PM', from: 18, to: 24 },
];

const parseHour = (timeStr) => {
    if (!timeStr) return 0;
    const [time, period] = timeStr.split(' ');
    let [h] = time.split(':').map(Number);
    if (period === 'PM' && h !== 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;
    return h;
};

const SearchBus = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const [allBuses, setAllBuses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    // Dynamic Lists
    const [cities, setCities] = useState([]);
    const [busTypes, setBusTypes] = useState([]);

    // Search inputs
    const [source, setSource] = useState(searchParams.get('source') || '');
    const [destination, setDestination] = useState(searchParams.get('destination') || '');
    const [date, setDate] = useState(searchParams.get('date') || new Date().toISOString().split('T')[0]);

    // Client-side filters
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [departureWindow, setDepartureWindow] = useState('');
    const [sortBy, setSortBy] = useState('popularity');

    useEffect(() => {
        const fetchFilters = async () => {
            try {
                const res = await busService.getSearchFilters();
                // Combine and unique sources & destinations for simplicity in dropdowns if needed, 
                // or keep them separate as provided by API. Let's keep them separate but merge for the dropdowns
                // to match the original CITIES behavior if the user prefers. 
                // However, the API returns separate sources/destinations.
                setCities(Array.from(new Set([...res.data.sources, ...res.data.destinations])));
                setBusTypes(res.data.bus_types);
            } catch (err) {
                console.error('Failed to fetch cities:', err);
            }
        };
        fetchFilters();

        const s = searchParams.get('source');
        const d = searchParams.get('destination');
        const dt = searchParams.get('date');
        if (s || d) {
            setSource(s || '');
            setDestination(d || '');
            setDate(dt || date);
            doSearch(s, d, dt);
        }
    }, []);

    const doSearch = async (s, d, dt) => {
        setLoading(true);
        setSearched(true);
        try {
            const res = await busService.search({ source: s, destination: d, date: dt });
            setAllBuses(res.data.buses || []);
        } catch (err) {
            console.error('Search failed', err);
            setAllBuses([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams({ source, destination, date });
        setSearchParams(params);
        doSearch(source, destination, date);
    };

    const toggleType = (type) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const resetFilters = () => {
        setSelectedTypes([]);
        setMinPrice('');
        setMaxPrice('');
        setDepartureWindow('');
        setSortBy('popularity');
    };

    // CLIENT-SIDE FILTERING + SORTING (reactive, no page reload)
    const filteredBuses = useMemo(() => {
        let result = [...allBuses];

        // Bus type filter
        if (selectedTypes.length > 0) {
            result = result.filter(b => selectedTypes.some(t => b.bus_type?.toLowerCase().includes(t.toLowerCase())));
        }

        // Price filter
        if (minPrice) result = result.filter(b => b.price >= Number(minPrice));
        if (maxPrice) result = result.filter(b => b.price <= Number(maxPrice));

        // Departure time filter
        if (departureWindow !== '') {
            const win = DEPARTURE_WINDOWS[Number(departureWindow)];
            if (win) {
                result = result.filter(b => {
                    const h = parseHour(b.departure_time);
                    return h >= win.from && h < win.to;
                });
            }
        }

        // Sorting
        switch (sortBy) {
            case 'price_asc': result.sort((a, b) => a.price - b.price); break;
            case 'price_desc': result.sort((a, b) => b.price - a.price); break;
            case 'departure': result.sort((a, b) => parseHour(a.departure_time) - parseHour(b.departure_time)); break;
            case 'rating': result.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
            case 'popularity':
            default:
                result.sort((a, b) => ((b.rating || 0) * 10 + (b.seats_available ? 0 : 5)) - ((a.rating || 0) * 10 + (a.seats_available ? 0 : 5)));
                break;
        }

        return result;
    }, [allBuses, selectedTypes, minPrice, maxPrice, departureWindow, sortBy]);

    return (
        <div className="bg-base min-h-screen pb-20 fade-in">
            {/* Professional Search Bar */}
            <div className="bg-white border-b border-slate-200 py-12 px-6">
                <div className="container mx-auto max-w-6xl">
                    <form onSubmit={handleSearch} className="flex flex-wrap gap-4 items-end">
                        <div className="flex-grow min-w-[200px] space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Departure</label>
                            <div className="relative group">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </span>
                                <select
                                    value={source} onChange={e => setSource(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all appearance-none"
                                >
                                    <option value="">Select Origin City</option>
                                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => { const t = source; setSource(destination); setDestination(t); }}
                            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand hover:border-brand/30 transition-all self-center mt-6 rotate-90 lg:rotate-0"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                        </button>

                        <div className="flex-grow min-w-[200px] space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Arrival</label>
                            <div className="relative group">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </span>
                                <select
                                    value={destination} onChange={e => setDestination(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all appearance-none"
                                >
                                    <option value="">Select Destination</option>
                                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="w-[180px] space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Travel Date</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                </span>
                                <input
                                    type="date" value={date} min={new Date().toISOString().split('T')[0]}
                                    onChange={e => setDate(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="bg-brand text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-brand/20 hover:bg-brand-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Find Buses
                        </button>
                    </form>
                </div>
            </div>

            {!searched ? (
                <div className="container mx-auto max-w-4xl px-6 py-32 text-center">
                    <div className="w-24 h-24 bg-brand-light text-brand rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    </div>
                    <h2 className="text-3xl font-black text-slate-900">Discover Your Route</h2>
                    <p className="text-text-muted mt-3 font-medium text-lg">Enter your details above to explore premium bus services.</p>
                </div>
            ) : (
                <div className="container mx-auto px-6 pt-12 grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Filters Sidebar */}
                    <aside className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 soft-shadow">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-black text-slate-900 leading-none">Filters</h3>
                                <button onClick={resetFilters} className="text-xs font-bold text-brand hover:underline">Clear all</button>
                            </div>

                            <div className="space-y-10">
                                {/* Bus Type */}
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Vehicle Type</p>
                                    <div className="flex flex-col gap-3">
                                        {busTypes.map(type => (
                                            <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                                <div className="relative flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedTypes.includes(type)}
                                                        onChange={() => toggleType(type)}
                                                        className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-md checked:bg-brand checked:border-brand transition-all cursor-pointer"
                                                    />
                                                    <svg className="absolute w-3 h-3 text-white left-1 pointer-events-none hidden peer-checked:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                                </div>
                                                <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{type}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Fare range (₹)</p>
                                    <div className="flex gap-3">
                                        <input
                                            type="number" placeholder="Min"
                                            value={minPrice} onChange={e => setMinPrice(e.target.value)}
                                            className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-brand/40"
                                        />
                                        <input
                                            type="number" placeholder="Max"
                                            value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                                            className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-brand/40"
                                        />
                                    </div>
                                </div>

                                {/* Departure Window */}
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Schedule</p>
                                    <div className="flex flex-col gap-3">
                                        {DEPARTURE_WINDOWS.map((w, i) => (
                                            <label key={i} className="flex items-center gap-3 cursor-pointer group">
                                                <div className="relative flex items-center">
                                                    <input
                                                        type="radio" name="dep_window"
                                                        checked={departureWindow === String(i)}
                                                        onChange={() => setDepartureWindow(String(i))}
                                                        className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-full checked:border-[6px] checked:border-brand transition-all cursor-pointer"
                                                    />
                                                </div>
                                                <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{w.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Results Area */}
                    <div className="lg:col-span-3 space-y-8">
                        <div className="flex flex-wrap gap-4 justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 soft-shadow">
                            <div>
                                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                                    {loading ? 'Processing...' : `${filteredBuses.length} Services Available`}
                                </h2>
                                <p className="text-xs font-bold text-text-muted mt-1 uppercase tracking-widest">
                                    {source} → {destination} · {new Date(date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order by</span>
                                <select
                                    value={sortBy} onChange={e => setSortBy(e.target.value)}
                                    className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/20 appearance-none"
                                >
                                    <option value="popularity">Popularity</option>
                                    <option value="price_asc">Lowest Price</option>
                                    <option value="price_desc">Highest Price</option>
                                    <option value="departure">Schedule</option>
                                    <option value="rating">Best Rated</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="py-32 flex flex-col items-center">
                                <div className="spinner border-brand mb-6 w-12 h-12"></div>
                                <p className="text-text-muted font-bold tracking-tight">Syncing available fleets...</p>
                            </div>
                        ) : filteredBuses.length > 0 ? (
                            <div className="space-y-6">
                                {filteredBuses.map(bus => (
                                    <BusCard key={bus.id} bus={bus} date={date} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-[3rem] p-24 text-center border border-slate-100 soft-shadow">
                                <div className="w-20 h-20 bg-slate-50 rounded-[1.5rem] flex items-center justify-center mx-auto mb-8">
                                    <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-2">No matching services</h3>
                                <p className="text-text-muted font-medium mb-8">Refine your search parameters to see more options.</p>
                                <button onClick={resetFilters} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black transition-all hover:bg-brand">
                                    Reset Selection
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBus;
