import React from 'react';
import { MapPin, Star } from 'lucide-react';

const venues = [
  {
    image: "https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg",
    title: "Adventure Park Experience",
    location: "Orlando, Florida",
    price: 29,
    rating: 4.8
  },
  {
    image: "https://images.pexels.com/photos/2372945/pexels-photo-2372945.jpeg",
    title: "Bowling Night Out",
    location: "Miami, Florida",
    price: 19,
    rating: 4.6
  },
  {
    image: "https://images.pexels.com/photos/2417726/pexels-photo-2417726.jpeg",
    title: "Escape Room Challenge",
    location: "New York, NY",
    price: 35,
    rating: 4.9
  },
  {
    image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
    title: "Axe Throwing Adventure",
    location: "Austin, TX",
    price: 25,
    rating: 4.7
  },
  {
    image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg",
    title: "Theme Park Thrills",
    location: "Los Angeles, CA",
    price: 89,
    rating: 4.9
  },
  {
    image: "https://images.pexels.com/photos/3321797/pexels-photo-3321797.jpeg",
    title: "Arcade Gaming Zone",
    location: "Seattle, WA",
    price: 15,
    rating: 4.5
  },
  {
    image: "https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg",
    title: "Luxury Cruise Experience",
    location: "Miami, Florida",
    price: 299,
    rating: 4.8
  },
  {
    image: "https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg",
    title: "Concert Hall Event",
    location: "Nashville, TN",
    price: 49,
    rating: 4.7
  }
];

interface VenueCardProps {
  index: number;
}

const VenueCard: React.FC<VenueCardProps> = ({ index }) => {
  const venue = venues[index % venues.length];

  return (
    <div 
      className="bg-white/5 backdrop-blur-md rounded-lg overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-500 group animate-slideUp min-w-[30%] flex-shrink-0 md:min-w-0 md:w-full"
      style={{ animationDelay: `${index * 100 + 1100}ms` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={venue.image}
          alt={venue.title}
          className="w-full aspect-[3/4] md:aspect-[4/3] object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-medium text-white transform translate-y-[-8px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          From ${venue.price}
        </div>
      </div>
      <div className="p-2 md:p-4 transform group-hover:translate-y-[-4px] transition-transform duration-500">
        <div className="flex items-start justify-between mb-1 md:mb-2">
          <h3 className="text-xs md:text-lg font-semibold text-white line-clamp-1 md:line-clamp-2">{venue.title}</h3>
          <div className="flex items-center gap-1 ml-1 flex-shrink-0">
            <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-400 fill-current" />
            <span className="text-xs md:text-sm font-medium text-white">{venue.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-400 mb-2 md:mb-3">
          <MapPin className="w-3 h-3 md:w-4 md:h-4" />
          <span className="text-[10px] md:text-sm truncate">{venue.location}</span>
        </div>
        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-1.5 md:py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-500 text-[10px] md:text-sm transform group-hover:scale-105">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default VenueCard;