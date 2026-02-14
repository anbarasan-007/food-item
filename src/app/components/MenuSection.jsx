import React from 'react';
import { Plus } from 'lucide-react';
export const MenuSection = ({ title, products }) => {
    return (<div className="container mx-auto px-4 mb-12">
      <h2 className="text-3xl font-bold text-primary mb-8">{title}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (<div key={product.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 flex gap-4">
             <div className="flex-1 space-y-2">
               <h3 className="font-bold text-lg text-secondary">{product.name}</h3>
               <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
               <div className="pt-4 font-bold text-secondary">GBP {product.price}</div>
             </div>
             <div className="relative w-32 h-32 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply"/>
                <button className="absolute bottom-2 right-2 w-8 h-8 bg-white text-secondary rounded-full shadow flex items-center justify-center hover:bg-gray-50 border border-gray-100">
                  <Plus size={18}/>
                </button>
             </div>
          </div>))}
      </div>
    </div>);
};
