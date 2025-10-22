import { ArrowLeft, Star, Clock } from 'lucide-react';
import { Restaurant, FoodItem } from '../lib/supabase';
import { FoodItemCard } from './FoodItemCard';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  foodItems: FoodItem[];
  onBack: () => void;
  onAddToCart: (item: FoodItem) => void;
}

export function RestaurantDetail({
  restaurant,
  foodItems,
  onBack,
  onAddToCart
}: RestaurantDetailProps) {
  const categories = Array.from(new Set(foodItems.map(item => item.category)));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-bold">{restaurant.name}</h2>
        </div>
      </div>

      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-lg shadow-lg p-4 mb-4">
          <h1 className="text-2xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-gray-600 mb-3">{restaurant.description}</p>

          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-1">
              <Star size={18} className="text-yellow-500" fill="currentColor" />
              <span className="font-semibold">{restaurant.rating}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600">
              <Clock size={18} />
              <span>{restaurant.delivery_time}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 pb-6">
          {categories.map(category => {
            const items = foodItems.filter(item => item.category === category);
            return (
              <div key={category}>
                <h3 className="text-lg font-bold mb-3 px-1">{category}</h3>
                <div className="space-y-3">
                  {items.map(item => (
                    <FoodItemCard
                      key={item.id}
                      foodItem={item}
                      onAddToCart={() => onAddToCart(item)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
