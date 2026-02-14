import React from 'react';
import { Search } from 'lucide-react';
const CATEGORIES = [
    "Offers", "Burgers", "Fries", "Snacks", "Salads", "Cold drinks", "Happy Meal®", "Desserts", "Hot drinks", "Sauces", "Orbit®"
];
export const PromoNav = () => {
    return (<div className="container mx-auto px-4 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-secondary">All Offers from McDonald’s East London</h2>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
          <input type="text" placeholder="Search from menu..." className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"/>
        </div>
      </div>

      <div className="bg-primary py-4 px-0 md:px-8">
        <ul className="flex overflow-x-auto gap-4 md:gap-8 px-4 items-center no-scrollbar text-white font-bold whitespace-nowrap">
          {CATEGORIES.map((cat, idx) => (<li key={idx} className={`cursor-pointer hover:opacity-80 transition-opacity ${idx === 0 ? 'bg-secondary text-white rounded-full px-4 py-1' : ''}`}>
              {cat}
            </li>))}
        </ul>
      </div>
    </div>);
};
