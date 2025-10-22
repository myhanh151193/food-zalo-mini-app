import { Plus } from 'lucide-react';
import { FoodItem } from '../lib/supabase';

interface FoodItemCardProps {
  foodItem: FoodItem;
  onAddToCart: () => void;
}

export function FoodItemCard({ foodItem, onAddToCart }: FoodItemCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="flex p-3 space-x-3">
        <img
          src={foodItem.image_url}
          alt={foodItem.name}
          className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
        />

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-base mb-1">{foodItem.name}</h4>
          <p className="text-gray-600 text-sm mb-2 line-clamp-2">{foodItem.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-orange-600 font-bold">
              {foodItem.price.toLocaleString('vi-VN')}đ
            </span>
            <button
              onClick={onAddToCart}
              className="bg-orange-500 hover:bg-orange-600 text-white p-1.5 rounded-full transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
