import React from 'react';
import { Clock, ShoppingBag, Bike } from 'lucide-react';
export const Hero = () => {
    return (<div className="container mx-auto px-4 py-8">
      <div className="relative rounded-2xl overflow-hidden bg-secondary text-white min-h-[400px] flex items-center">
        {/* Background Pattern or Gradient */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent z-10"></div>
        
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 w-full p-8 md:p-16 gap-8 items-center">
          <div className="space-y-6">
            <p className="text-sm font-medium opacity-80">I'm lovin' it!</p>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              McDonald’s East London
            </h2>
            
            <div className="flex flex-wrap gap-4 py-4">
              <div className="flex items-center gap-3 bg-secondary/50 border border-white/20 px-4 py-3 rounded-full backdrop-blur-sm">
                <ShoppingBag size={20}/>
                <span className="text-sm font-medium">Minimum Order: 12 GBP</span>
              </div>
              <div className="flex items-center gap-3 bg-secondary/50 border border-white/20 px-4 py-3 rounded-full backdrop-blur-sm">
                <Bike size={20}/>
                <span className="text-sm font-medium">Delivery in 20-25 Minutes</span>
              </div>
            </div>
          </div>
          
          <div className="relative h-full flex justify-center md:justify-end items-center">
             {/* Main Burger Image */}
             <div className="relative z-10 w-full max-w-md">
                <img src="https://images.unsplash.com/photo-1651843465180-5965076f7368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBhbmQlMjBmcmllcyUyMG1lYWx8ZW58MXx8fHwxNzcwNzk1MDMzfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="McDonalds Meal" className="w-full h-auto object-contain drop-shadow-2xl"/>
             </div>
             
             {/* Rating Badge */}
             <div className="absolute bottom-4 left-4 md:bottom-10 md:left-0 bg-white text-secondary px-4 py-3 rounded-lg shadow-lg z-20 flex flex-col items-center">
                <span className="text-3xl font-bold">3.4</span>
                <div className="flex text-primary text-xs space-x-0.5 my-1">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-gray-300">★</span>
                </div>
                <span className="text-xs text-gray-500">1,360 reviews</span>
             </div>
          </div>
        </div>

        {/* Orange Open Badge */}
        <div className="absolute bottom-0 left-8 bg-primary text-white px-8 py-3 rounded-t-xl font-bold flex items-center gap-2 z-20">
          <Clock size={20}/>
          Open until 3:00 AM
        </div>
      </div>
    </div>);
};
