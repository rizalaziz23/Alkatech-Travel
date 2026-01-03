import React from 'react';
import { Button } from './Button';
import { MapPin, Calendar, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/travelhero/1920/1080" 
          alt="Travel Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center text-white pt-20">
        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-medium mb-4 uppercase tracking-wider">
          Explore the World with Alkatech
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
          Your Journey,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
            Beautifully Crafted
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto drop-shadow-md">
          Discover handpicked destinations, luxury stays, and curated itineraries powered by AI. Let's make your dream trip a reality.
        </p>

        {/* Quick Search Bar */}
        <div className="bg-white p-2 rounded-full shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 animate-in slide-in-from-bottom-10 fade-in duration-700">
          <div className="flex items-center gap-3 px-6 py-3 w-full border-b md:border-b-0 md:border-r border-gray-100">
            <MapPin className="text-teal-500 w-5 h-5 flex-shrink-0" />
            <input 
              type="text" 
              placeholder="Where to?" 
              className="w-full outline-none text-gray-700 placeholder-gray-400 bg-transparent"
            />
          </div>
          <div className="flex items-center gap-3 px-6 py-3 w-full border-b md:border-b-0 md:border-r border-gray-100">
            <Calendar className="text-teal-500 w-5 h-5 flex-shrink-0" />
            <input 
              type="date" 
              className="w-full outline-none text-gray-700 bg-transparent"
            />
          </div>
          <div className="flex items-center gap-3 px-6 py-3 w-full">
            <Users className="text-teal-500 w-5 h-5 flex-shrink-0" />
            <select className="w-full outline-none text-gray-700 bg-transparent">
              <option>2 Travelers</option>
              <option>1 Traveler</option>
              <option>3 Travelers</option>
              <option>4+ Travelers</option>
            </select>
          </div>
          <div className="p-2 w-full md:w-auto">
            <Button className="w-full md:w-auto shadow-none">Search</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
