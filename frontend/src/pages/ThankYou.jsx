import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jsPDF } from 'jspdf';

const ThankYou = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    // Guard: if no booking state, redirect home
    if (!state) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 fade-in">
                <div className="text-center">
                    <h2 className="text-2xl font-black text-accent mb-4">No Booking Found</h2>
                    <p className="text-gray-400 mb-6">It looks like you haven't completed a booking yet.</p>
                    <Link to="/" className="bg-primary text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-primary-dark transition-all">Go Home</Link>
                </div>
            </div>
        );
    }

    const { bookingId, bus, selectedSeats, travelDate, finalPrice, paymentMethod } = state;
    const seatLabels = selectedSeats?.map(s => typeof s === 'object' ? s.number : s).join(', ') || 'N/A';

    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFillColor(79, 70, 229);
        doc.rect(0, 0, 210, 40, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('BusTrack', 20, 20);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text('Booking Receipt', 20, 30);

        // Reset text color
        doc.setTextColor(30, 30, 30);

        // Booking ID
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text(`Booking ID: ${bookingId}`, 20, 60);

        // Divider line
        doc.setLineWidth(0.5);
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 65, 190, 65);

        // Details table
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        const details = [
            ['Passenger Name', user?.name || 'Passenger'],
            ['Bus Name', bus?.bus_name || 'N/A'],
            ['From', bus?.source || 'N/A'],
            ['To', bus?.destination || 'N/A'],
            ['Departure', bus?.departure_time || 'N/A'],
            ['Travel Date', travelDate || 'N/A'],
            ['Seat(s)', seatLabels],
            ['Payment Method', paymentMethod || 'N/A'],
        ];

        let y = 78;
        details.forEach(([label, value]) => {
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(120, 120, 120);
            doc.text(label, 20, y);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(30, 30, 30);
            doc.text(String(value), 90, y);
            y += 12;
        });

        // Total
        doc.line(20, y, 190, y);
        y += 10;
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(79, 70, 229);
        doc.text('Total Paid:', 20, y);
        doc.text(`INR ${finalPrice}`, 90, y);

        // Footer
        y += 30;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(150, 150, 150);
        doc.text('Thank you for choosing BusTrack. Have a safe journey!', 20, y);
        doc.text(`Generated on ${new Date().toLocaleDateString('en-IN')}`, 20, y + 8);

        doc.save(`BusTrack_Receipt_${bookingId}.pdf`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-6 fade-in">
            <div className="container mx-auto max-w-2xl">

                {/* Success Banner */}
                <div className="text-center mb-12">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-100">
                        <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-black text-accent tracking-tight mb-3">Thank you! 🎉</h1>
                    <p className="text-xl text-gray-500 font-medium">Your payment was successful.</p>
                </div>

                {/* Booking Card */}
                <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden mb-8">

                    {/* Card Header */}
                    <div className="bg-primary p-8 text-white">
                        <p className="text-xs font-black uppercase tracking-widest text-primary-light opacity-70 mb-1">Booking Confirmed</p>
                        <h2 className="text-3xl font-black tracking-tighter">#{bookingId}</h2>
                    </div>

                    {/* Card Body */}
                    <div className="p-8 space-y-5">
                        {[
                            { label: 'Passenger', value: user?.name || 'Passenger', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                            { label: 'Bus', value: bus?.bus_name, icon: 'M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2' },
                            { label: 'Route', value: `${bus?.source} → ${bus?.destination}`, icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' },
                            { label: 'Travel Date', value: travelDate, icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
                            { label: 'Seat(s)', value: seatLabels, icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
                            { label: 'Departure', value: bus?.departure_time, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                        ].map(({ label, value, icon }) => (
                            <div key={label} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
                                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon} />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</p>
                                    <p className="font-bold text-accent">{value || 'N/A'}</p>
                                </div>
                            </div>
                        ))}

                        {/* Total */}
                        <div className="flex items-center justify-between pt-4">
                            <span className="text-lg font-black text-gray-400 uppercase tracking-widest">Total Paid</span>
                            <span className="text-4xl font-black text-accent">₹{finalPrice}</span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={handleDownloadPDF}
                        className="flex-1 flex items-center justify-center gap-3 bg-primary text-white py-4 rounded-2xl font-black shadow-xl shadow-primary/25 hover:bg-primary-dark transition-all transform active:scale-[0.98]"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Download Receipt PDF
                    </button>
                    <Link
                        to="/"
                        className="flex-1 flex items-center justify-center gap-3 bg-gray-100 text-accent py-4 rounded-2xl font-black hover:bg-gray-200 transition-all transform active:scale-[0.98]"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ThankYou;
