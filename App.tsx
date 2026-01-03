import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PackageCard } from './components/PackageCard';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { POPULAR_PACKAGES, TESTIMONIALS } from './constants';
import { ArrowRight, Star, Plane, Shield, Headphones } from 'lucide-react';
import { Button } from './components/Button';

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-900 bg-gray-50 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      
      <Hero />

      {/* Features / Offers Strip */}
      <section className="bg-white py-12 border-b border-gray-100 relative z-20 -mt-10 rounded-t-3xl shadow-sm mx-4 md:mx-0">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Plane, title: 'Best Flight Deals', desc: 'We compare hundreds of airlines to find you the best price.' },
              { icon: Shield, title: 'Secure Booking', desc: 'Your payments are protected with top-tier security standards.' },
              { icon: Headphones, title: '24/7 Support', desc: 'Our team is here to help you, anytime, anywhere.' },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="p-3 bg-teal-100 text-teal-600 rounded-lg">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section id="packages" className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Top Destinations</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Popular Packages</h2>
            </div>
            <Button variant="outline" className="hidden md:flex">
              View All Packages <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {POPULAR_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Button variant="outline">View All Packages</Button>
          </div>
        </div>
      </section>

      {/* Destinations (Gallery Grid) */}
      <section id="destinations" className="py-20 bg-white">
        <div className="container mx-auto px-4">
           <div className="text-center mb-16">
              <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Explore</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Trending Destinations</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
             {/* Large Item */}
             <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl cursor-pointer">
               <img src="https://picsum.photos/seed/maldives/800/800" alt="Maldives" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
               <div className="absolute bottom-6 left-6 text-white">
                 <h3 className="text-2xl font-bold">Maldives</h3>
                 <p className="opacity-90">Tropical Paradise</p>
               </div>
             </div>
             
             {/* Small Items */}
             <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
               <img src="https://picsum.photos/seed/greece/400/400" alt="Greece" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <h3 className="text-lg font-bold">Greece</h3>
                 <p className="text-sm opacity-90">Ancient History</p>
               </div>
             </div>
             
             <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
               <img src="https://picsum.photos/seed/italy/400/400" alt="Italy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <h3 className="text-lg font-bold">Italy</h3>
                 <p className="text-sm opacity-90">Culinary Delight</p>
               </div>
             </div>

             <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
               <img src="https://picsum.photos/seed/thailand/400/400" alt="Thailand" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <h3 className="text-lg font-bold">Thailand</h3>
                 <p className="text-sm opacity-90">Exotic Culture</p>
               </div>
             </div>

             <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
               <img src="https://picsum.photos/seed/dubai/400/400" alt="Dubai" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <h3 className="text-lg font-bold">Dubai</h3>
                 <p className="text-sm opacity-90">Modern Luxury</p>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Booking Section */}
      <BookingSection />

      {/* Testimonials */}
      <section className="py-20 bg-teal-900 text-white relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-800 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-800 rounded-full blur-3xl opacity-20 -ml-20 -mb-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Travelers Say</h2>
            <p className="text-teal-200 max-w-2xl mx-auto">Read trusted reviews from our community of world travelers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-teal-800/50 backdrop-blur-sm p-8 rounded-2xl border border-teal-700">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                     <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`} />
                  ))}
                </div>
                <p className="text-gray-200 mb-6 italic">"{t.comment}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-teal-500" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-teal-300 text-sm">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4">
           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Ready for your next adventure?</h2>
           <p className="text-gray-600 text-xl mb-10 max-w-2xl mx-auto">Join thousands of travelers who have found their perfect getaway with Alkatech.</p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button className="px-10 py-4 text-lg">Explore Packages</Button>
             <Button variant="outline" className="px-10 py-4 text-lg">Contact Support</Button>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
