import React, { useState } from 'react';
import { generateItinerary } from '../services/geminiService';
import { GeneratedItinerary } from '../types';
import { Button } from './Button';
import { Loader2, Sparkles, Map, Calendar, CheckCircle } from 'lucide-react';

export const BookingSection: React.FC = () => {
  const [formData, setFormData] = useState({
    destination: '',
    checkInDate: '',
    days: 5,
    travelers: 2,
    name: '',
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [step, setStep] = useState<'details' | 'itinerary' | 'confirmation'>('details');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateItinerary = async () => {
    if (!formData.destination) return;
    
    setLoading(true);
    const result = await generateItinerary(formData.destination, formData.days, formData.travelers);
    setItinerary(result);
    setLoading(false);
    if (result) {
      setStep('itinerary');
    }
  };

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep('confirmation');
    }, 1000);
  };

  return (
    <div id="contact" className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Side: Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-teal-100 text-teal-700 p-2 rounded-lg">
              <Calendar className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-bold text-gray-800">Plan Your Trip</h2>
          </div>

          {step === 'confirmation' ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h3>
              <p className="text-gray-600">Thank you, {formData.name}. We have sent the confirmation details to {formData.email}.</p>
              <Button onClick={() => setStep('details')} className="mt-8" variant="outline">Plan Another Trip</Button>
            </div>
          ) : (
            <form onSubmit={handleBookNow} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                <input
                  type="text"
                  name="destination"
                  required
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="e.g. Kyoto, Japan"
                  className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:bg-white focus:border-teal-500 transition-colors outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    name="checkInDate"
                    required
                    value={formData.checkInDate}
                    onChange={handleChange}
                    className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:bg-white focus:border-teal-500 transition-colors outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Days)</label>
                  <input
                    type="number"
                    name="days"
                    min="1"
                    max="30"
                    value={formData.days}
                    onChange={handleChange}
                    className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:bg-white focus:border-teal-500 transition-colors outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Travelers</label>
                <select
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:bg-white focus:border-teal-500 transition-colors outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-gray-100">
                 <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <input
                    type="text"
                    name="name"
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:border-teal-500 border border-transparent"
                   />
                   <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:border-teal-500 border border-transparent"
                   />
                 </div>
              </div>

              <div className="flex gap-4 pt-2">
                <Button 
                  type="button" 
                  onClick={handleGenerateItinerary} 
                  disabled={loading || !formData.destination}
                  className="flex-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:shadow-indigo-500/30"
                >
                   {loading ? <Loader2 className="animate-spin" /> : <Sparkles className="w-4 h-4" />}
                   {loading ? 'Thinking...' : 'AI Suggest'}
                </Button>
                <Button type="submit" className="flex-[2]">
                  Book Now
                </Button>
              </div>
              <p className="text-xs text-gray-500 text-center">
                *Click 'AI Suggest' to get a free custom itinerary before booking!
              </p>
            </form>
          )}
        </div>

        {/* Right Side: Visuals or AI Result */}
        <div className="relative min-h-[500px] h-full">
           {step === 'details' && (
             <div className="h-full rounded-3xl overflow-hidden relative group">
                <img 
                  src="https://picsum.photos/seed/travelplanning/800/1000" 
                  alt="Travel Planning" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-10">
                  <div className="text-white">
                    <h3 className="text-3xl font-bold mb-2">Customize Your Journey</h3>
                    <p className="text-white/80">Tell us where you want to go, and let our advanced AI build the perfect schedule for you.</p>
                  </div>
                </div>
             </div>
           )}

           {step === 'itinerary' && itinerary && (
             <div className="bg-white rounded-3xl shadow-xl border border-gray-100 h-full overflow-hidden flex flex-col animate-in fade-in slide-in-from-right-10">
                <div className="p-6 bg-indigo-600 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">{itinerary.destination}</h3>
                      <p className="text-indigo-100 text-sm mt-1">{itinerary.description}</p>
                    </div>
                    <Map className="w-8 h-8 text-indigo-300" />
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                  {itinerary.itinerary.map((day) => (
                    <div key={day.day} className="relative pl-8 border-l-2 border-indigo-100 last:border-0 pb-6 last:pb-0">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-white"></div>
                      <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">Day {day.day}</span>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">{day.title}</h4>
                      <ul className="space-y-2">
                        {day.activities.map((act, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                            <span className="block w-1.5 h-1.5 mt-1.5 rounded-full bg-indigo-300 flex-shrink-0"></span>
                            {act}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
                  <p className="text-sm text-gray-500">Includes: Hotels • Transfers • Guided Tours</p>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
