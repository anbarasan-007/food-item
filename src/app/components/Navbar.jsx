import React from 'react';
import { MapPin, ShoppingBasket, ChevronDown, User } from 'lucide-react';
export const Navbar = () => {
    return (<div className="w-full bg-white shadow-sm z-50">
      {/* Top Bar */}
      <div className="bg-[#FAFAFA] border-b border-gray-200 hidden md:block">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-xs lg:text-sm">
          <div className="flex items-center gap-1">
            <span className="text-gray-500">Get 5% Off your first order,</span>
            <span className="font-bold text-primary">Promo: ORDER5</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-gray-700"/>
              <span className="text-gray-700">Regent Street, A4, A4201, London</span>
              <a href="#" className="text-primary underline font-medium">Change Location</a>
            </div>
            <div className="bg-[#028643] text-white px-4 py-2 rounded-b-lg flex items-center gap-3 -mt-2 pb-3 rounded-t-none">
              <ShoppingBasket size={18}/>
              <span className="font-semibold">23 Items</span>
              <span className="opacity-80">GBP 79.89</span>
              <div className="bg-white/20 rounded-full p-0.5">
                <ChevronDown size={14}/>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <h1 className="text-3xl font-black text-secondary tracking-tighter">
            Order<span className="text-primary">.uk</span>
          </h1>
          <nav className="hidden lg:flex items-center gap-8 font-medium text-gray-700">
            <a href="#" className="text-primary font-bold">Home</a>
            <a href="#" className="hover:text-primary transition-colors">Special Offers</a>
            <a href="#" className="hover:text-primary transition-colors">Restaurants</a>
            <a href="#" className="hover:text-primary transition-colors">Track Order</a>
          </nav>
        </div>
        
        <button className="flex items-center gap-2 bg-secondary text-primary-foreground px-6 py-3 rounded-full font-bold hover:bg-secondary/90 transition-colors">
          <User size={20}/>
          Login/Signup
        </button>
      </div>
    </div>);
};
