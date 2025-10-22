import { ShoppingCart, MapPin } from 'lucide-react';

interface HeaderProps {
  cartItems: number;
  onCartClick: () => void;
}

export function Header({ cartItems, onCartClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-orange-600">FoodZalo</h1>
          </div>

          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <MapPin size={16} />
            <span>Giao đến: Nhà</span>
          </div>

          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingCart size={24} className="text-gray-700" />
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
