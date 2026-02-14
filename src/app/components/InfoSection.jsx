import React from 'react';
import { Clock, MapPin, StickyNote } from 'lucide-react';
export const InfoSection = () => {
    return (<div className="bg-[#FBFBFB] py-12 mb-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 flex flex-col md:flex-row gap-8 md:gap-16">
          
          {/* Delivery Info */}
          <div className="flex-1">
            <h3 className="flex items-center gap-2 font-bold text-xl text-secondary mb-6">
              <MapPin className="text-secondary"/> Delivery information
            </h3>
            <div className="space-y-4 text-sm text-gray-700">
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Monday:</span>
                <span>12:00 AM–3:00 AM, 8:00 AM–3:00 AM</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Tuesday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Wednesday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Thursday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Friday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Saturday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold min-w-[80px]">Sunday:</span>
                <span>8:00 AM–12:00 AM</span>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                <span className="font-bold min-w-[80px]">Estimated time until delivery:</span>
                <span>20 min</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex-1">
             <h3 className="flex items-center gap-2 font-bold text-xl text-secondary mb-6">
              <StickyNote className="text-secondary"/> Contact information
            </h3>
            <div className="space-y-6 text-sm text-gray-700">
              <p>
                If you have allergies or other dietary restrictions, please contact the restaurant. The restaurant will provide food-specific information upon request.
              </p>
              <div>
                <div className="font-bold mb-1">Phone number</div>
                <div className="text-lg">+934443-43</div>
              </div>
              <div>
                <div className="font-bold mb-1">Website</div>
                <a href="#" className="text-lg text-gray-600 hover:underline">http://mcdonalds.uk/</a>
              </div>
            </div>
          </div>

          {/* Operational Times */}
          <div className="flex-1 bg-secondary text-white p-6 rounded-lg -m-2 md:-my-8 md:mr-0 relative z-10">
            <h3 className="flex items-center gap-2 font-bold text-xl mb-6">
              <Clock className="text-white"/> Operational Times
            </h3>
            <div className="space-y-4 text-xs md:text-sm text-gray-300">
              <div className="flex justify-between">
                <span className="font-bold">Monday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Tuesday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Wednesday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Thursday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Friday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Saturday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Sunday:</span>
                <span>8:00 AM–3:00 AM</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>);
};
