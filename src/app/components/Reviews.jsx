import React from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
const REVIEWS = [
    {
        id: 1,
        name: "St Glx",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        text: "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        avatar: "https://images.unsplash.com/photo-1672462478040-a5920e2c23d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzcwODY4MzE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
        id: 2,
        name: "St Glx",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        text: "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: 3,
        name: "St Glx",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        text: "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: 4,
        name: "St Glx",
        location: "South London",
        date: "24th September, 2023",
        rating: 5,
        text: "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
    }
];
// Custom Arrows
function NextArrow(props) {
    const { onClick } = props;
    return (<div className="absolute -top-16 right-0 bg-primary rounded-full p-2 cursor-pointer text-white hover:opacity-80 transition" onClick={onClick}>
      <ChevronRight size={24}/>
    </div>);
}
function PrevArrow(props) {
    const { onClick } = props;
    return (<div className="absolute -top-16 right-14 bg-primary rounded-full p-2 cursor-pointer text-white hover:opacity-80 transition" onClick={onClick}>
      <ChevronLeft size={24}/>
    </div>);
}
export const Reviews = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };
    return (<div className="bg-[#D9D9D9]/20 py-16 mb-16 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-secondary mb-12">Customer Reviews</h2>
        
        <div className="-mx-4">
          <Slider {...settings}>
            {REVIEWS.map((review) => (<div key={review.id} className="px-4">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                        <img src={review.avatar} alt={review.name} className="w-full h-full object-cover"/>
                      </div>
                      <div className="relative">
                        <div className="h-6 w-1 bg-primary absolute -left-4 top-1 rounded-r"></div>
                        <h4 className="font-bold text-sm">{review.name}</h4>
                        <p className="text-xs text-primary">{review.location}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                       <div className="flex text-primary text-xs mb-1">
                          {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor"/>)}
                       </div>
                       <div className="flex items-center gap-1 text-xs text-gray-400">
                         <Clock size={10}/>
                         {review.date}
                       </div>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {review.text}
                  </p>
                </div>
              </div>))}
          </Slider>
        </div>

        {/* Rating Summary */}
        <div className="flex justify-center mt-12">
            <div className="relative w-48 h-20 bg-white rounded-lg shadow flex flex-col items-center justify-center border border-gray-100">
               {/* Decorative ticks roughly positioned */}
               <div className="absolute -top-3 -left-3 rotate-[-15deg]"><img src="https://img.icons8.com/color/48/star--v1.png" className="w-8 h-8 opacity-20" alt=""/></div>

               <span className="text-4xl font-black text-secondary">3.4</span>
               <div className="flex text-primary text-xs space-x-0.5">
                  <Star size={12} fill="currentColor"/>
                  <Star size={12} fill="currentColor"/>
                  <Star size={12} fill="currentColor"/>
                  <Star size={12} fill="currentColor"/>
                  <Star size={12} className="text-gray-300" fill="currentColor"/>
               </div>
               <span className="text-xs text-gray-400 mt-1">1,360 reviews</span>
            </div>
        </div>
      </div>
    </div>);
};
function Star({ fill = "none", ...props }) {
    return (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>);
}
