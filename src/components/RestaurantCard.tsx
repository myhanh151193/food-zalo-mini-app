import { Star, Clock } from 'lucide-react';
import { Restaurant } from '../lib/supabase';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-lg mb-1">{restaurant.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-1">{restaurant.description}</p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            <span className="text-gray-700 font-medium">{restaurant.rating}</span>
          </div>

          <div className="flex items-center space-x-1 text-gray-600">
            <Clock size={16} />
            <span>{restaurant.delivery_time}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
