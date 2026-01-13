import React, { useState } from 'react';

type BookingStep = 'contact' | 'qualifying' | 'coach-selection' | 'calendar' | 'success';

interface UserData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    linkedin: string;
    revenue: string;
    goal: string;
    coach: string;
    date: string | null;
    time: string | null;
    consent: boolean;
}

const mockSlots = [
    { date: '2025-05-15', times: ['10:00 AM', '11:00 AM', '2:00 PM', '3:30 PM'] },
    { date: '2025-05-16', times: ['9:00 AM', '1:00 PM', '4:00 PM'] },
    { date: '2025-05-17', times: ['10:30 AM', '11:30 AM', '3:00 PM'] },
    { date: '2025-05-19', times: ['10:00 AM', '2:00 PM', '2:30 PM', '4:30 PM'] },
    { date: '2025-05-20', times: ['09:00 AM', '11:00 AM', '01:00 PM'] },
];

const coaches = [
    {
        id: 'matt',
        name: 'Matt Busardo',
        title: 'CERTIFIED FITNESS COACH',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Certified Fitness Coach & Personal Training Specialist with years of experience helping clients achieve their fitness goals through personalized coaching, nutrition guidance, and proven training methodologies.',
        quote: '"Your body is capable of amazing things. Let\'s unlock your full potential together."',
        stats: { clients: '500+', experience: '10+', satisfaction: '95%' },
        role: 'Senior Coach',
        slots: 1,
        available: true,
    },
    {
        id: 'ben',
        name: 'Ben Start',
        title: 'STRATEGY LEAD',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Expert in B2B copy and offer creation, helping you craft irresistible offers.',
        quote: '"Strategy is the art of sacrifice. Focus on what matters."',
        stats: { clients: '200+', experience: '5+', satisfaction: '98%' },
        role: 'Strategy Lead',
        slots: 0,
        available: false,
    },
    {
        id: 'liv',
        name: 'Liv Davis',
        title: 'GROWTH SPECIALIST',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Focuses on systems and automation to help you reclaim your time.',
        quote: '"Systems set you free. Let\'s build your machine."',
        stats: { clients: '350+', experience: '7+', satisfaction: '96%' },
        role: 'Growth Specialist',
        slots: 4,
        available: true,
    },
];

const BookingFlow: React.FC = () => {
    const [step, setStep] = useState<BookingStep>('contact');
    const [data, setData] = useState<UserData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        linkedin: '',
        revenue: '',
        goal: '',
        coach: '',
        date: null,
        time: null,
        consent: false,
    });
    const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sendToWebhook = async () => {
        setIsSubmitting(true);
        try {
            await fetch('https://services.leadconnectorhq.com/hooks/ivfSCuofuO0I4LzIKMId/webhook-trigger/0f4f0ba0-3206-443e-8c49-b5355168413e', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: data.firstName,
                    lastName: data.lastName,
                    email: data.email,
                    phone: data.phone,
                    source: 'Website Booking Flow'
                }),
            });
        } catch (error) {
            console.error('Error sending to webhook:', error);
            // We continue anyway so the user can still book
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleNext = async () => {
        if (step === 'contact') {
            await sendToWebhook();
            setStep('qualifying');
        }
        else if (step === 'qualifying') setStep('coach-selection');
        else if (step === 'coach-selection') setStep('calendar');
        else if (step === 'calendar' && data.date && data.time) setStep('success');
    };

    const handleBack = () => {
        if (step === 'qualifying') setStep('contact');
        else if (step === 'coach-selection') setStep('qualifying');
        else if (step === 'calendar') setStep('coach-selection');
    };

    const updateData = (field: keyof UserData, value: any) => {
        setData((prev) => ({ ...prev, [field]: value }));
    };

    const isContactValid = data.firstName && data.lastName && data.email && data.phone && data.consent;
    const isQualifyingValid = data.revenue && data.goal && data.linkedin;
    const isCoachSelected = !!data.coach;

    const selectedCoach = coaches.find(c => c.id === data.coach) || coaches[0]; // Default to Matt for "No Preference" UI

    return (
        <div className={`w-full mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative transition-all duration-500 ${step === 'calendar' ? 'max-w-6xl' : 'max-w-2xl'}`}>
            {/* Progress Bar */}
            <div className="h-1 w-full bg-white/5">
                <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
                    style={{
                        width:
                            step === 'contact' ? '20%' :
                                step === 'qualifying' ? '40%' :
                                    step === 'coach-selection' ? '60%' :
                                        step === 'calendar' ? '80%' : '100%'
                    }}
                />
            </div>

            <div className={`p-8 md:p-12 min-h-[600px] flex flex-col ${step === 'calendar' ? 'bg-[#0a0a0a]' : ''}`}>
                {step === 'contact' && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
                        <h2 className="text-3xl font-bold text-white mb-2">Let's get started</h2>
                        <p className="text-gray-400 mb-8">We just need a few details to prepare for our call.</p>

                        <div className="space-y-6 flex-1">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300 ml-1">First Name</label>
                                    <input
                                        type="text"
                                        placeholder="John"
                                        value={data.firstName}
                                        onChange={(e) => updateData('firstName', e.target.value)}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300 ml-1">Last Name</label>
                                    <input
                                        type="text"
                                        placeholder="Doe"
                                        value={data.lastName}
                                        onChange={(e) => updateData('lastName', e.target.value)}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Work Email</label>
                                <input
                                    type="email"
                                    placeholder="john@company.com"
                                    value={data.email}
                                    onChange={(e) => updateData('email', e.target.value)}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+1 (555) 000-0000"
                                    value={data.phone}
                                    onChange={(e) => updateData('phone', e.target.value)}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                />
                            </div>

                            <div className="flex items-start gap-3 pt-2">
                                <input
                                    type="checkbox"
                                    id="consent"
                                    checked={data.consent}
                                    onChange={(e) => updateData('consent', e.target.checked)}
                                    className="mt-1 w-4 h-4 rounded border-gray-600 bg-black/20 text-blue-500 focus:ring-blue-500/50"
                                />
                                <label htmlFor="consent" className="text-xs text-gray-400 leading-relaxed">
                                    I agree to receive SMS and email messages from Growth Intelligence. Reply STOP to opt out. Message and data rates may apply.
                                </label>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={handleNext}
                                disabled={!isContactValid || isSubmitting}
                                className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${isContactValid && !isSubmitting
                                        ? 'bg-white text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                                        : 'bg-white/10 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    'Next Step'
                                )}
                            </button>
                        </div>
                    </div>
                )}

                {step === 'qualifying' && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
                        <h2 className="text-3xl font-bold text-white mb-2">Almost there</h2>
                        <p className="text-gray-400 mb-8">Help us understand your current stage.</p>

                        <div className="space-y-8 flex-1">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">LinkedIn Profile URL</label>
                                <input
                                    type="text"
                                    placeholder="linkedin.com/in/johndoe"
                                    value={data.linkedin}
                                    onChange={(e) => updateData('linkedin', e.target.value)}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-medium text-gray-300 ml-1">Current Monthly Revenue</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['<$10k', '$10k - $30k', '$30k - $50k', '$50k+'].map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => updateData('revenue', opt)}
                                            className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${data.revenue === opt
                                                    ? 'bg-blue-500/20 border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                                                    : 'bg-black/20 border-white/10 text-gray-400 hover:bg-white/5 hover:border-white/20'
                                                }`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-medium text-gray-300 ml-1">Primary Goal</label>
                                <div className="grid grid-cols-1 gap-3">
                                    {['Done-for-you Lead Gen', 'Consulting / Coaching', 'Partnership', 'Other'].map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => updateData('goal', opt)}
                                            className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all text-left ${data.goal === opt
                                                    ? 'bg-blue-500/20 border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                                                    : 'bg-black/20 border-white/10 text-gray-400 hover:bg-white/5 hover:border-white/20'
                                                }`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between items-center">
                            <button
                                onClick={handleBack}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleNext}
                                disabled={!isQualifyingValid}
                                className={`px-8 py-3 rounded-xl font-bold transition-all ${isQualifyingValid
                                        ? 'bg-white text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                                        : 'bg-white/10 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                Next Step
                            </button>
                        </div>
                    </div>
                )}

                {step === 'coach-selection' && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
                        <h2 className="text-3xl font-bold text-white mb-2">Select your Coach</h2>
                        <p className="text-gray-400 mb-8">Choose a specialist or let us match you.</p>

                        <div className="space-y-4 flex-1">
                            {coaches.map((coach) => (
                                <button
                                    key={coach.id}
                                    onClick={() => coach.available && updateData('coach', coach.id)}
                                    disabled={!coach.available}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all relative group overflow-hidden ${data.coach === coach.id
                                            ? 'bg-blue-500/10 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                                            : coach.available
                                                ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                                                : 'bg-black/40 border-white/5 opacity-50 cursor-not-allowed'
                                        }`}
                                >
                                    <div className="flex items-center gap-4 relative z-10">
                                        <img
                                            src={coach.image}
                                            alt={coach.name}
                                            className="w-16 h-16 rounded-full object-cover border-2 border-white/10"
                                        />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-bold text-white text-lg">{coach.name}</h3>
                                                    <p className="text-blue-400 text-xs font-medium uppercase tracking-wider mb-1">{coach.role}</p>
                                                </div>
                                                <div className={`px-2 py-1 rounded text-xs font-medium ${coach.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                                    }`}>
                                                    {coach.slots > 0 ? `${coach.slots} slots left` : 'Fully Booked'}
                                                </div>
                                            </div>
                                            <p className="text-gray-400 text-sm mt-1">{coach.bio}</p>
                                        </div>
                                    </div>

                                    {data.coach === coach.id && (
                                        <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                                    )}
                                </button>
                            ))}

                            <div className="flex justify-center pt-2">
                                <button
                                    onClick={() => updateData('coach', 'no-preference')}
                                    className={`text-sm transition-colors ${data.coach === 'no-preference' ? 'text-blue-400 underline underline-offset-4' : 'text-gray-500 hover:text-gray-300'
                                        }`}
                                >
                                    No coach preference (Show all availability)
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between items-center">
                            <button
                                onClick={handleBack}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleNext}
                                disabled={!isCoachSelected}
                                className={`px-8 py-3 rounded-xl font-bold transition-all ${isCoachSelected
                                        ? 'bg-white text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                                        : 'bg-white/10 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                View Calendar
                            </button>
                        </div>
                    </div>
                )}

                {step === 'calendar' && (
                    <div className="animate-in fade-in slide-in-from-right-8 duration-500 grid md:grid-cols-12 gap-8 h-full">
                        {/* Left Column: Coach Details */}
                        <div className="md:col-span-5 flex flex-col justify-between border-r border-white/5 pr-8">
                            <div>
                                <div className="flex flex-col items-center text-center mb-8">
                                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-green-500 to-emerald-500 mb-4">
                                        <img src={selectedCoach.image} alt={selectedCoach.name} className="w-full h-full rounded-full object-cover border-4 border-black" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">{selectedCoach.name}</h3>
                                    <p className="text-green-500 text-xs font-bold tracking-widest uppercase mt-1">{selectedCoach.title}</p>
                                </div>

                                <div className="flex justify-between border-y border-white/10 py-4 mb-6">
                                    <div className="text-center w-1/2 border-r border-white/10">
                                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Session Duration</div>
                                        <div className="text-white font-medium">60 Minutes</div>
                                    </div>
                                    <div className="text-center w-1/2">
                                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Platform</div>
                                        <div className="text-white font-medium">Video Call</div>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    {selectedCoach.bio}
                                </p>

                                <div className="bg-green-500/10 border-l-2 border-green-500 p-4 mb-8">
                                    <p className="text-green-500 italic text-sm">{selectedCoach.quote}</p>
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-8">
                                    <div className="text-center">
                                        <div className="text-green-500 font-bold text-xl">{selectedCoach.stats.clients}</div>
                                        <div className="text-[10px] text-gray-500 uppercase">Clients</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-green-500 font-bold text-xl">{selectedCoach.stats.experience}</div>
                                        <div className="text-[10px] text-gray-500 uppercase">Years Exp.</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-green-500 font-bold text-xl">{selectedCoach.stats.satisfaction}</div>
                                        <div className="text-[10px] text-gray-500 uppercase">Satisfaction</div>
                                    </div>
                                </div>

                                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                    <h4 className="text-white font-medium mb-2">What to Expect</h4>
                                    <p className="text-xs text-gray-400 leading-relaxed">
                                        Once you book your coaching session, you'll receive a confirmation email and calendar invitation with all the details. We'll connect via video call for our conversation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Calendar & Time */}
                        <div className="md:col-span-7 flex flex-col h-full bg-[#111] rounded-2xl p-6 border border-white/5">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-white mb-1">Select Your Date & Time</h2>
                                <p className="text-gray-400 text-sm">Choose a convenient time for your coaching session</p>
                            </div>

                            <div className="flex-1 flex flex-col gap-6">
                                {/* Calendar Grid (Mock) */}
                                <div className="border border-white/5 rounded-xl p-4 bg-black/20">
                                    <div className="flex items-center justify-between mb-4 px-2">
                                        <button className="text-gray-500 hover:text-white"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                                        <span className="text-white font-medium">May 2025</span>
                                        <button className="text-gray-500 hover:text-white"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
                                    </div>

                                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                            <div key={d} className="text-xs text-gray-600 font-medium py-1">{d}</div>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-7 gap-1">
                                        {/* Mock days padding */}
                                        {[...Array(4)].map((_, i) => <div key={`pad-${i}`} />)}

                                        {/* Mock days 1-31 */}
                                        {[...Array(31)].map((_, i) => {
                                            const day = i + 1;
                                            const dateStr = `2025-05-${day.toString().padStart(2, '0')}`;
                                            const slot = mockSlots.find(s => s.date === dateStr);
                                            const isSelected = data.date === dateStr;

                                            return (
                                                <button
                                                    key={day}
                                                    disabled={!slot}
                                                    onClick={() => {
                                                        if (slot) {
                                                            setSelectedDateIndex(mockSlots.indexOf(slot));
                                                            updateData('date', slot.date);
                                                            updateData('time', '');
                                                        }
                                                    }}
                                                    className={`h-10 w-10 text-sm rounded-full flex items-center justify-center transition-all mx-auto relative ${isSelected ? 'bg-green-500 text-black font-bold shadow-[0_0_15px_rgba(34,197,94,0.4)]' :
                                                            slot ? 'text-white hover:bg-white/10' : 'text-gray-700 cursor-not-allowed'
                                                        }`}
                                                >
                                                    {day}
                                                    {slot && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-green-500 rounded-full" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Time Selection */}
                                <div>
                                    <div className="flex items-center justify-between mb-3 px-1">
                                        <label className="text-sm font-medium text-gray-300">Available Times</label>
                                        <span className="text-xs text-gray-500">GMT-05:00 Eastern Time</span>
                                    </div>
                                    {data.date ? (
                                        <div className="grid grid-cols-3 gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                            {mockSlots.find(s => s.date === data.date)?.times.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => updateData('time', time)}
                                                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${data.time === time
                                                            ? 'bg-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                                                            : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                                                        }`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-4 border border-dashed border-white/10 rounded-xl text-center text-gray-600 text-sm">
                                            Select a date above to see times
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-8 flex justify-between items-center pt-6 border-t border-white/5">
                                <button
                                    onClick={handleBack}
                                    className="text-gray-400 hover:text-white transition-colors text-sm"
                                >
                                    Back
                                </button>
                                <button
                                    onClick={handleNext}
                                    disabled={!data.date || !data.time}
                                    className={`px-8 py-3 rounded-xl font-bold transition-all ${data.date && data.time
                                            ? 'bg-green-500 text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                                            : 'bg-white/10 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    Confirm Booking
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'success' && (
                    <div className="animate-in fade-in zoom-in-95 duration-500 flex-1 flex flex-col items-center justify-center text-center py-12">
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h2>
                        <p className="text-gray-400 mb-8 max-w-sm">
                            Thanks {data.firstName}, we've sent a calendar invite to <span className="text-white">{data.email}</span> for:
                        </p>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 w-full max-w-sm mb-8">
                            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 relative overflow-hidden">
                                    {data.coach !== 'no-preference' && data.coach ? (
                                        <img src={coaches.find(c => c.id === data.coach)?.image} className="w-full h-full object-cover" />
                                    ) : null}
                                </div>
                                <div className="text-left">
                                    <div className="font-bold text-white">Strategy Session</div>
                                    <div className="text-xs text-gray-400">
                                        with {data.coach === 'no-preference' ? 'Growth Intelligence Team' : coaches.find(c => c.id === data.coach)?.name}
                                    </div>
                                </div>
                            </div>
                            <div className="text-left space-y-2">
                                <div className="flex items-center gap-3 text-gray-300">
                                    <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span>{new Date(data.date!).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-300">
                                    <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{data.time}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => window.location.href = '/'}
                            className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:scale-105 transition-transform"
                        >
                            Return Home
                        </button>
                    </div>
                )}
            </div>

            <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
        </div>
    );
};

export default BookingFlow;
