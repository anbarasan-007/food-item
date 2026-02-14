import React from 'react';
import { MapPin } from 'lucide-react';
export const MapSection = () => {
    return (<div className="container mx-auto px-4 mb-16">
       <div className="relative w-full h-[400px] rounded-xl overflow-hidden bg-gray-200">
         {/* Map Image Placeholder */}
         <img src="https://images.unsplash.com/photo-1582909184950-f5d85d232510?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb25kb24lMjBzdHJlZXQlMjBtYXAlMjBwbGFufGVufDF8fHx8MTc3MDg3NTAwOXww&ixlib=rb-4.1.0&q=80&w=1080" alt="Map Location" className="w-full h-full object-cover"/>
         
         {/* Floating Card */}
         <div className="absolute top-8 left-8 bg-secondary text-white p-6 rounded-xl max-w-sm shadow-2xl">
            <h3 className="text-2xl font-bold mb-1">McDonald’s</h3>
            <p className="text-primary text-sm font-bold mb-4">South London</p>
            
            <p className="text-sm text-gray-300 mb-4">
              Tooley St, London Bridge, London SE1 2TF, United Kingdom
            </p>
            
            <div className="space-y-2 text-sm mb-4">
               <div>
                  <span className="font-bold block text-white">Phone number</span>
                  <span className="text-primary">+934443-43</span>
               </div>
               <div>
                  <span className="font-bold block text-white">Website</span>
                  <a href="#" className="text-primary hover:underline">http://mcdonalds.uk/</a>
               </div>
            </div>
         </div>
         
         {/* Map Pin Icon (Visual Only) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="bg-primary text-white p-3 rounded-full shadow-lg animate-bounce">
              <MapPin size={32} fill="white"/>
            </div>
         </div>
       </div>
    </div>);
};
