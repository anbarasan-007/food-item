import React from 'react';
import { Plus } from 'lucide-react';
const OFFERS = [
    {
        title: "First Order Discount",
        discount: "-20%",
        image: "https://images.unsplash.com/photo-1536255187577-810d29780d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHdvbWFuJTIwZWF0aW5nJTIwYnVyZ2VyfGVufDF8fHx8MTc3MDg3NTAwOHww&ixlib=rb-4.1.0&q=80&w=1080",
        label: "McDonald's East London"
    },
    {
        title: "Vegan Discount",
        discount: "-20%",
        image: "https://images.unsplash.com/photo-1646807080938-bb78e62d9f02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBlYXRpbmclMjBidXJnZXIlMjBmYXN0JTIwZm9vZHxlbnwxfHx8fDE3NzA4NzUwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
        label: "McDonald's East London"
    },
    {
        title: "Free Ice Cream Offer",
        discount: "-100%",
        image: "https://images.unsplash.com/photo-1700323851649-0d00098e6f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwc2VydmUlMjBpY2UlMjBjcmVhbSUyMGNvbmV8ZW58MXx8fHwxNzcwODc1MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        label: "McDonald's East London"
    }
];
export const Offers = () => {
    return (<div className="container mx-auto px-4 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {OFFERS.map((offer, idx) => (<div key={idx} className="relative h-64 rounded-xl overflow-hidden group cursor-pointer shadow-lg">
            <img src={offer.image} alt={offer.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            
            <div className="absolute top-0 right-0 bg-secondary text-white px-4 py-2 rounded-bl-xl font-bold">
              {offer.discount}
            </div>

            <div className="absolute bottom-0 left-0 p-6 w-full">
              <p className="text-primary text-sm font-bold mb-1">{offer.label}</p>
              <h3 className="text-white text-2xl font-bold mb-2">{offer.title}</h3>
            </div>

            <div className="absolute bottom-6 right-6">
               <button className="bg-white text-secondary w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                 <Plus size={24}/>
               </button>
            </div>
          </div>))}
      </div>
    </div>);
};
