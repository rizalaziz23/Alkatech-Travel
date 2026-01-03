import React from 'react';
import { TravelPackage } from '../types';
import { Clock, Star, Check } from 'lucide-react';
import { Button } from './Button';

interface PackageCardProps {
  pkg: TravelPackage;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          {pkg.rating} ({pkg.reviews})
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-sm font-medium opacity-90">{pkg.destination}</p>
          <h3 className="text-xl font-bold">{pkg.title}</h3>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Clock className="w-4 h-4" />
            <span>{pkg.days} Days / {pkg.days - 1} Nights</span>
          </div>
          <p className="text-2xl font-bold text-teal-600">${pkg.price}</p>
        </div>

        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
          {pkg.description}
        </p>

        <div className="mb-6 space-y-2">
          {pkg.inclusions.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-4 h-4 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                <Check className="w-2.5 h-2.5 text-teal-500" />
              </div>
              {item}
            </div>
          ))}
          {pkg.inclusions.length > 3 && (
            <p className="text-xs text-teal-500 font-medium pl-6">+ {pkg.inclusions.length - 3} more inclusions</p>
          )}
        </div>

        <div className="mt-auto">
          <Button fullWidth variant="outline" className="border-teal-200 hover:bg-teal-50 text-teal-700">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};
