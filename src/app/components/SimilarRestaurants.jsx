import React from 'react';
const RESTAURANTS = [
    { name: "McDonald's London", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/1200px-McDonald%27s_Golden_Arches.svg.png" },
    { name: "Papa Johns", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Papa_John%27s_Pizza_logo.svg" }, // Placeholder logos or styled text
    { name: "KFC West London", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/KFC_logo.svg/1200px-KFC_logo.svg.png" },
    { name: "Texas Chicken", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2a/Texas_Chicken_logo.svg/1200px-Texas_Chicken_logo.svg.png" },
    { name: "Burger King", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Burger_King_logo_%281999%29.svg/2024px-Burger_King_logo_%281999%29.svg.png" },
    { name: "Shaurma 1", logo: "https://img.icons8.com/color/96/kebab.png" } // Generic
];
export const SimilarRestaurants = () => {
    return (<div className="container mx-auto px-4 mb-20">
      <h2 className="text-3xl font-bold text-secondary mb-8">Similar Restaurants</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
         {RESTAURANTS.map((rest, idx) => (<div key={idx} className="group">
             <div className="bg-gray-100 rounded-lg h-40 flex items-center justify-center p-8 mb-2 border border-transparent group-hover:border-primary/50 transition-colors">
               <img src={rest.logo} alt={rest.name} className="max-w-full max-h-full object-contain filter drop-shadow-sm"/>
             </div>
             <h4 className="font-bold text-center text-secondary text-sm">{rest.name}</h4>
           </div>))}
      </div>
    </div>);
};
