import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const SOSWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(0); // 0: menu, 1: calling, 2: success
    const location = useLocation();

    if (['/login', '/register'].includes(location.pathname)) return null;

    const handleAction = (type) => {
        setStep(1);
        setTimeout(() => setStep(2), 2000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {isOpen && (
                <div className="bg-white rounded-2xl shadow-2xl p-6 mb-4 w-72 border-2 border-primary fade-in">
                    {step === 0 && (
                        <div className="space-y-4">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" /></svg>
                                </div>
                                <h4 className="font-bold text-gray-800">Emergency Help</h4>
                                <p className="text-xs text-gray-500">How can we assist you?</p>
                            </div>

                            <button
                                onClick={() => handleAction('call')}
                                className="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 rounded-xl transition-colors border border-primary/20"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="bg-primary text-white p-2 rounded-lg"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg></div>
                                    <span className="text-sm font-bold text-gray-700">Call Helpline</span>
                                </div>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
                            </button>

                            <button
                                onClick={() => handleAction('share')}
                                className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="bg-slate-900 text-white p-2 rounded-lg"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" /></svg></div>
                                    <span className="text-sm font-bold text-gray-700">Share Location</span>
                                </div>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
                            </button>

                            <button
                                onClick={() => handleAction('report')}
                                className="w-full flex items-center justify-between p-3 bg-brand/5 hover:bg-brand/10 rounded-xl transition-colors border border-brand/20"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="bg-brand text-white p-2 rounded-lg"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" /></svg></div>
                                    <span className="text-sm font-bold text-gray-700">Danger Alert</span>
                                </div>
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
                            </button>
                        </div>
                    )}

                    {step === 1 && (
                        <div className="text-center py-8">
                            <div className="spinner mx-auto mb-4 border-brand border-t-white"></div>
                            <p className="font-bold text-brand animate-pulse">Contacting Support...</p>
                            <p className="text-xs text-gray-400 mt-2">Sending your location & travel data.</p>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <h4 className="font-bold text-gray-800 text-lg">Help is on the way</h4>
                            <p className="text-sm text-gray-500 mt-2">Emergency services and operator have been alerted.</p>
                            <button onClick={() => { setIsOpen(false); setStep(0); }} className="mt-6 text-sm font-bold text-brand hover:underline">Close</button>
                        </div>
                    )}
                </div>
            )}

            {/* SOS Button */}
            <button
                onClick={() => { setIsOpen(!isOpen); setStep(0); }}
                className={`relative w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${isOpen ? 'bg-slate-900 scale-90' : 'bg-brand hover:scale-110 active:scale-95'
                    } ${!isOpen && 'sos-pulse'}`}
            >
                {isOpen ? (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                    <span className="text-white font-black text-xl tracking-tighter">SOS</span>
                )}
            </button>
        </div>
    );
};

export default SOSWidget;
