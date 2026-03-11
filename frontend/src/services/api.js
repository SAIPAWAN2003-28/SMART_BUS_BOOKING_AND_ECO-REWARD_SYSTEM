import axios from 'axios';
export const MOCK_MODE = false;

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Mock Data Definitions
const MOCK_DATA = {
    user: {
        id: 'user_1',
        name: 'Rahul Sharma',
        email: 'passenger@example.com',
        phone: '9876543210',
        role: 'passenger',
        points: 1250,
        trips: 12,
        carbon_saved: 42.8,
        address: '123, Marine Drive, Mumbai',
        member_since: 'Jan 2024'
    },
    admin: {
        id: 'admin_1',
        name: 'System Admin',
        email: 'admin@example.com',
        role: 'admin'
    },
    buses: [
        { id: 'b1', bus_name: 'Sharma Travels', bus_type: 'AC Sleeper', source: 'Mumbai', destination: 'Pune', departure_time: '10:00 PM', arrival_time: '02:00 AM', price: 650, rating: 4.5, amenities: ['WiFi', 'AC', 'Water'], seats_available: 12 },
        { id: 'b2', bus_name: 'Purple Express', bus_type: 'Volvo Multi-Axle', source: 'Mumbai', destination: 'Pune', departure_time: '11:30 PM', arrival_time: '03:30 AM', price: 850, rating: 4.8, amenities: ['WiFi', 'AC', 'Blanket', 'Pillow'], seats_available: 4 },
        { id: 'b3', bus_name: 'Neeta Tours', bus_type: 'Non-AC Seater', source: 'Mumbai', destination: 'Pune', departure_time: '06:00 AM', arrival_time: '10:00 AM', price: 400, rating: 4.2, amenities: ['Charging Port'], seats_available: 28 },
        { id: 'b4', bus_name: 'VRL Travels', bus_type: 'AC Seater', source: 'Pune', destination: 'Mumbai', departure_time: '08:00 AM', arrival_time: '11:30 AM', price: 450, rating: 4.4, amenities: ['AC', 'Water'], seats_available: 15 },
        { id: 'b5', bus_name: 'KPN Express', bus_type: 'AC Sleeper', source: 'Bangalore', destination: 'Chennai', departure_time: '09:00 PM', arrival_time: '03:30 AM', price: 550, rating: 4.3, amenities: ['WiFi', 'AC', 'Charging Port'], seats_available: 20 },
        { id: 'b6', bus_name: 'SRS Travels', bus_type: 'Non-AC Sleeper', source: 'Bangalore', destination: 'Chennai', departure_time: '07:00 AM', arrival_time: '12:00 PM', price: 350, rating: 3.9, amenities: ['Charging Port'], seats_available: 35 },
        { id: 'b7', bus_name: 'Kallada Travels', bus_type: 'Volvo Multi-Axle', source: 'Hyderabad', destination: 'Bangalore', departure_time: '08:00 PM', arrival_time: '04:00 AM', price: 750, rating: 4.7, amenities: ['WiFi', 'AC', 'Blanket', 'Snacks'], seats_available: 6 },
        { id: 'b8', bus_name: 'Parveen Travels', bus_type: 'AC Seater', source: 'Delhi', destination: 'Jaipur', departure_time: '06:00 AM', arrival_time: '10:30 AM', price: 380, rating: 4.1, amenities: ['AC', 'Water'], seats_available: 22 },
    ],
    bookings: [
        { id: 'bk_1', booking_id: 'BT9921', bus_name: 'Sharma Travels', source: 'Mumbai', destination: 'Pune', travel_date: '2026-03-15', status: 'confirmed', total_price: 650, seat_numbers: ['12', '13'] },
        { id: 'bk_2', booking_id: 'BT8810', bus_name: 'VRL Travels', source: 'Bengaluru', destination: 'Chennai', travel_date: '2026-02-28', status: 'completed', total_price: 1200, seat_numbers: ['4'] },
        { id: 'bk_3', booking_id: 'BT7754', bus_name: 'Purple Express', source: 'Mumbai', destination: 'Goa', travel_date: '2026-02-10', status: 'completed', total_price: 1500, seat_numbers: ['A1'] }
    ],
    rewards: {
        points: 1250,
        badges: ['Eco-Warrior', 'Frequent Flyer', 'Early Bird', 'Safety First'],
        coupons: [
            { id: 'c1', code: 'BUS30', discount: '30% Off', min_spend: 500, expiry: '2026-04-10' },
            { id: 'c2', code: 'SAVER100', discount: '₹100 Off', min_spend: 1000, expiry: '2026-05-01' },
            { id: 'c3', code: 'FIRST50', discount: '50% Off', min_spend: 200, expiry: '2026-12-31' }
        ],
        history: [
            { date: '2026-03-10', activity: 'Points Redeemed (BUS30)', points: -300 },
            { date: '2026-03-05', activity: 'Trip Mumbai-Pune', points: 50 },
            { date: '2026-02-28', activity: 'Trip Blr-Chennai', points: 120 }
        ]
    },
    analytics: {
        total_trips: 12,
        total_spent: 8500,
        carbon_saved_kg: 42.8,
        points: 1250,
        monthly_labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        trips_per_month: [2, 4, 3, 5, 2, 6, 4, 5, 3, 4, 2, 5],
        carbon_data: [1.2, 2.5, 1.8, 3.2, 1.4, 4.0, 2.8, 3.5, 2.0, 2.9, 1.3, 3.4],
        popular_routes: [
            { id: 1, route: 'Mumbai-Pune', count: 15 },
            { id: 2, route: 'Delhi-Jaipur', count: 12 },
            { id: 3, route: 'Blr-Chennai', count: 8 }
        ],
        preferred_days: [
            { day: 'Friday', count: 4 },
            { day: 'Sunday', count: 3 },
            { day: 'Saturday', count: 2 }
        ],
        total_distance_km: 1250,
        admin: {
            total_users: 1240,
            total_bookings: 8420,
            total_issues: 142,
            open_issues: 12,
            daily_revenue: [12000, 15000, 11000, 18000, 22000, 25000, 21000],
            popular_routes: [
                { id: 1, route: 'Mumbai-Pune', count: 15 },
                { id: 2, route: 'Delhi-Jaipur', count: 12 },
                { id: 3, route: 'Blr-Chennai', count: 8 }
            ]
        }
    }
};

// Mock Helper to wrap data in Axios-like response
const mockResponse = (data) => Promise.resolve({ data });

// Mock error helper — mimics an axios rejection with response.data.error
const mockError = (errorMsg, statusCode = 400) => Promise.reject({
    response: { status: statusCode, data: { error: errorMsg } }
});

// ─── In-Memory User Store (survives the session in memory) ───────────────────
// Pre-seeded with two test accounts. New registrations are added here.
const MOCK_USERS = [
    {
        id: 'user_1',
        name: 'Rahul Sharma',
        email: 'passenger@example.com',
        phone: '9876543210',
        password: 'password123',
        role: 'passenger',
        created_at: '2024-01-15T00:00:00Z'
    },
    {
        id: 'admin_1',
        name: 'System Admin',
        email: 'admin@example.com',
        phone: '9000000001',
        password: 'admin123',
        role: 'admin',
        created_at: '2024-01-01T00:00:00Z'
    }
];

// Shared mutable issue store — synced between passenger and admin
const MOCK_ISSUES = [
    {
        id: 'i1',
        passenger_name: 'Rahul Sharma',
        issue_type: 'Bus Delay',
        booking_id: 'BT9921',
        description: 'Bus was delayed by 2 hours from Mumbai to Pune with no prior notification to passengers.',
        status: 'pending',
        admin_response: '',
        created_at: '2026-03-10T08:30:00Z'
    },
    {
        id: 'i2',
        passenger_name: 'Anjali Singh',
        issue_type: 'Seat Issue',
        booking_id: 'BT8810',
        description: 'The allocated seat (B12) was already occupied when I boarded the bus in Chennai.',
        status: 'resolved',
        admin_response: 'We sincerely apologize. A partial refund of ₹150 has been issued to your account.',
        created_at: '2026-03-09T14:00:00Z'
    }
];

export const authService = {
    login: (email, password) => {
        if (MOCK_MODE) {
            const normalizedEmail = email.trim().toLowerCase();
            const user = MOCK_USERS.find(
                u => u.email.toLowerCase() === normalizedEmail && u.password === password
            );
            if (!user) {
                return mockError('Invalid email or password. Please check your credentials.', 401);
            }
            const userData = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, created_at: user.created_at };
            localStorage.setItem('access_token', 'mock_token_' + user.id);
            localStorage.setItem('mock_user_id', user.id);
            return mockResponse({ user: userData, access: 'mock_token_' + user.id, refresh: 'mock_refresh_' + user.id });
        }
        return api.post('/login', { email, password });
    },
    register: (userData) => {
        if (MOCK_MODE) {
            const normalizedEmail = userData.email.trim().toLowerCase();
            const existing = MOCK_USERS.find(u => u.email.toLowerCase() === normalizedEmail);
            if (existing) {
                return mockError('Email already registered. Please use a different email or log in.', 400);
            }
            const newUser = {
                id: 'u_' + Date.now(),
                name: userData.name.trim(),
                email: normalizedEmail,
                phone: userData.phone,
                password: userData.password,
                role: 'passenger',
                created_at: new Date().toISOString()
            };
            MOCK_USERS.push(newUser);
            return mockResponse({ message: 'Registration successful. Please log in.' });
        }
        return api.post('/register', userData);
    },
    getMe: () => {
        if (MOCK_MODE) {
            const userId = localStorage.getItem('mock_user_id');
            const user = MOCK_USERS.find(u => u.id === userId) || MOCK_USERS[0];
            const userData = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role };
            return mockResponse({ user: userData });
        }
        return api.get('/me');
    },
    updateProfile: (data) => {
        if (MOCK_MODE) {
            const userId = localStorage.getItem('mock_user_id');
            const idx = MOCK_USERS.findIndex(u => u.id === userId);
            if (idx > -1) Object.assign(MOCK_USERS[idx], data);
            return mockResponse({ ...MOCK_USERS[idx] });
        }
        return api.patch('/me', data);
    },
};

export const busService = {
    search: (params) => MOCK_MODE ? mockResponse({ buses: MOCK_DATA.buses }) : api.get('/buses', { params }),
    getById: (id) => MOCK_MODE ? mockResponse({ bus: MOCK_DATA.buses.find(b => b.id === id) || MOCK_DATA.buses[0] }) : api.get(`/bus/${id}`),
    getSearchFilters: () => MOCK_MODE ? mockResponse({ sources: CITIES, destinations: CITIES, bus_types: BUS_TYPES }) : api.get('/search-filters'),
    getSeats: (busId, date) => {
        if (MOCK_MODE) {
            const booked = ['1', '5', '8', '15', '22'];
            const allSeats = Array.from({ length: 40 }, (_, i) => {
                const seatNum = (i + 1).toString();
                const is_booked = booked.includes(seatNum);
                return {
                    seat_number: seatNum,
                    is_booked,
                    seat_type: i % 2 === 0 ? 'Sleeper' : 'Seater',
                    gender: is_booked ? (Math.random() > 0.5 ? 'Male' : 'Female') : null
                };
            });
            return mockResponse({ seats: allSeats });
        }
        return api.get(`/seats/${busId}`, { params: { date } });
    },
};

export const bookingService = {
    book: (data) => MOCK_MODE ? mockResponse({ id: 'BK' + Math.floor(Math.random() * 10000) }) : api.post('/book', data),
    getMyBookings: () => MOCK_MODE ? mockResponse({ bookings: MOCK_DATA.bookings }) : api.get('/mybookings'),
    modifyBooking: (id, data) => MOCK_MODE ? mockResponse({ message: 'Booking updated successfully', id }) : api.patch(`/bookings/${id}`, data),
    cancelBooking: (id) => MOCK_MODE ? mockResponse({ message: 'Booking cancelled', id }) : api.delete(`/bookings/${id}`),
};

export const issueService = {
    report: (data) => {
        if (MOCK_MODE) {
            // Parse FormData or plain object
            const booking_id = data instanceof FormData ? data.get('booking_id') : data.booking_id;
            const issue_type = data instanceof FormData ? data.get('issue_type') : data.issue_type;
            const description = data instanceof FormData ? data.get('description') : data.description;
            const newIssue = {
                id: 'i' + Date.now(),
                passenger_name: 'Rahul Sharma',
                issue_type,
                booking_id,
                description,
                status: 'pending',
                admin_response: '',
                created_at: new Date().toISOString()
            };
            MOCK_ISSUES.unshift(newIssue);
            return mockResponse({ message: 'Issue reported successfully', issue: newIssue });
        }
        return api.post('/report-issue', data);
    },
    getMyIssues: () => MOCK_MODE ? mockResponse({ issues: MOCK_ISSUES }) : api.get('/myissues'),
};

export const rewardService = {
    getRewards: () => MOCK_MODE ? mockResponse(MOCK_DATA.rewards) : api.get('/rewards'),
    getCoupons: () => MOCK_MODE ? mockResponse(MOCK_DATA.rewards.coupons) : api.get('/rewards/coupons'),
    redeem: (id) => MOCK_MODE ? mockResponse({ success: true, points_remaining: 950 }) : api.post('/rewards/redeem', { id }),
};

export const analyticsService = {
    getStats: () => MOCK_MODE ? mockResponse(MOCK_DATA.analytics) : api.get('/analytics'),
};

export const chatbotService = {
    sendMessage: (msg) => {
        if (!MOCK_MODE) return api.post('/chatbot', { msg });

        const lowerMsg = msg.toLowerCase();
        let reply = "I'm a mock assistant! I can help you with bookings, cancellations, payments, and seat selections.";

        if (lowerMsg.includes('book')) {
            reply = "To book a bus, go to the 'Book Bus' page, enter your source, destination, and date, then select a bus from the list.";
        } else if (lowerMsg.includes('pay')) {
            reply = "You can pay using Credit Card, UPI, or Net Banking on the checkout page.";
        } else if (lowerMsg.includes('cancel')) {
            reply = "To cancel yours tickets, visit your Dashboard, go to Bookings, and click the 'Cancel' button. A nominal fee may apply.";
        } else if (lowerMsg.includes('refund')) {
            reply = "Refunds are processed within 5-7 business days to the original payment method after cancellation.";
        } else if (lowerMsg.includes('time') || lowerMsg.includes('route')) {
            reply = "Bus timings and routes differ by operator. You can view detailed itineraries on the 'Select Seats' page during booking.";
        } else if (lowerMsg.includes('seat')) {
            reply = "Select your preferred 'Sleeper' or 'Seater' tickets after choosing a bus. You must specify gender when selecting seats per safety compliance rules.";
        }

        return new Promise(resolve => setTimeout(() => resolve({ data: { response: reply } }), 1000));
    }
};

export const adminService = {
    getUsers: () => {
        if (MOCK_MODE) {
            const users = MOCK_USERS.map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, role: u.role, created_at: u.created_at }));
            return mockResponse(users);
        }
        return api.get('/admin/users');
    },
    getBookings: () => MOCK_MODE ? mockResponse(MOCK_DATA.bookings) : api.get('/admin/bookings'),
    getIssues: () => MOCK_MODE ? mockResponse([...MOCK_ISSUES]) : api.get('/admin/issues'),
    getAnalytics: () => MOCK_MODE ? mockResponse({ ...MOCK_DATA.analytics.admin, total_users: MOCK_USERS.length, total_bookings: MOCK_DATA.bookings.length, open_issues: MOCK_ISSUES.filter(i => i.status === 'pending').length, popular_routes: MOCK_DATA.analytics.popular_routes }) : api.get('/admin/analytics'),
    getBuses: () => MOCK_MODE ? mockResponse(MOCK_DATA.buses) : api.get('/admin/buses'),
    createBus: (data) => {
        if (MOCK_MODE) { MOCK_DATA.buses.push({ ...data, id: 'b' + Date.now() }); return mockResponse({ ...data, id: 'b' + Date.now() }); }
        return api.post('/admin/buses', data);
    },
    updateBus: (id, data) => {
        if (MOCK_MODE) { const i = MOCK_DATA.buses.findIndex(b => b.id === id); if (i > -1) MOCK_DATA.buses[i] = { ...MOCK_DATA.buses[i], ...data }; return mockResponse(data); }
        return api.put(`/admin/buses/${id}`, data);
    },
    deleteBus: (id) => {
        if (MOCK_MODE) { const i = MOCK_DATA.buses.findIndex(b => b.id === id); if (i > -1) MOCK_DATA.buses.splice(i, 1); return mockResponse({ message: 'Deleted' }); }
        return api.delete(`/admin/buses/${id}`);
    },
    updateIssue: (id, updates) => {
        if (MOCK_MODE) {
            const idx = MOCK_ISSUES.findIndex(i => i.id === id);
            if (idx > -1) Object.assign(MOCK_ISSUES[idx], updates);
            return mockResponse({ ...MOCK_ISSUES[idx], ...updates });
        }
        return api.patch(`/admin/issues/${id}`, updates);
    },
};

export default api;
