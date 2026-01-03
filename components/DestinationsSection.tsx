import React, { useState } from 'react';
import { DESTINATIONS } from '../constants';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export const DestinationsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Beach', 'Mountain', 'City', 'Cultural'];

  const filteredDestinations = activeFilter === 'All' 
    ? DESTINATIONS 
    : DESTINATIONS.filter(d => d.category === activeFilter);

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Explore</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900">Trending Destinations</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            From the soaring peaks of the Alps to the turquoise waters of the Maldives, discover your next adventure.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDestinations.map((dest) => (
            <div 
              key={dest.id} 
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Content */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                  {dest.category}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-bold leading-tight">{dest.name}</h3>
                    <div className="flex items-center gap-1 text-gray-300 text-sm mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{dest.country}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-500/20 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-bold">{dest.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-300 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  {dest.description}
                </p>
                
                <div className="flex items-center justify-between border-t border-white/20 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <div className="text-sm">
                    <span className="text-gray-400">From </span>
                    <span className="font-bold text-teal-300">${dest.price}</span>
                  </div>
                  <button className="text-sm font-semibold hover:text-teal-300 flex items-center gap-1">
                    Explore <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More (Visual) */}
        <div className="mt-12 text-center">
           <Button variant="outline" className="px-8">Load More Destinations</Button>
        </div>
      </div>
    </section>
  );
};
