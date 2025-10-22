import { useState, useEffect } from 'react';
import { supabase, Restaurant, FoodItem } from './lib/supabase';
import { useCart } from './hooks/useCart';
import { Header } from './components/Header';
import { RestaurantCard } from './components/RestaurantCard';
import { RestaurantDetail } from './components/RestaurantDetail';
import { CartModal } from './components/CartModal';
import { CheckoutModal } from './components/CheckoutModal';
import { Search } from 'lucide-react';

function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalAmount,
    totalItems
  } = useCart();

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .select('*')
        .eq('is_active', true)
        .order('rating', { ascending: false });

      if (error) throw error;
      setRestaurants(data || []);
    } catch (error) {
      console.error('Error loading restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFoodItems = async (restaurantId: string) => {
    try {
      const { data, error } = await supabase
        .from('food_items')
        .select('*')
        .eq('restaurant_id', restaurantId)
        .eq('is_available', true)
        .order('category');

      if (error) throw error;
      setFoodItems(data || []);
    } catch (error) {
      console.error('Error loading food items:', error);
    }
  };

  const handleRestaurantClick = async (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    await loadFoodItems(restaurant.id);
  };

  const handleAddToCart = (item: FoodItem) => {
    addToCart(item as any);
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleConfirmOrder = async (orderData: {
    address: string;
    phone: string;
    notes: string;
  }) => {
    try {
      const userId = 'zalo_user_' + Date.now();

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: userId,
          restaurant_id: selectedRestaurant?.id || cart[0]?.restaurant_id,
          total_amount: totalAmount,
          delivery_address: orderData.address,
          phone: orderData.phone,
          notes: orderData.notes,
          status: 'pending'
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = cart.map(item => ({
        order_id: order.id,
        food_item_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      alert('Đặt hàng thành công! Đơn hàng của bạn đang được xử lý.');
      clearCart();
      setShowCheckout(false);
      setSelectedRestaurant(null);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại.');
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedRestaurant) {
    return (
      <>
        <RestaurantDetail
          restaurant={selectedRestaurant}
          foodItems={foodItems}
          onBack={() => setSelectedRestaurant(null)}
          onAddToCart={handleAddToCart}
        />
        {showCart && (
          <CartModal
            cart={cart}
            onClose={() => setShowCart(false)}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
            totalAmount={totalAmount}
          />
        )}
        {showCheckout && (
          <CheckoutModal
            onClose={() => setShowCheckout(false)}
            onConfirm={handleConfirmOrder}
            totalAmount={totalAmount}
          />
        )}
        {totalItems > 0 && !showCart && (
          <button
            onClick={() => setShowCart(true)}
            className="fixed bottom-6 right-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full shadow-lg font-semibold flex items-center space-x-2 transition-colors z-40"
          >
            <span>Giỏ hàng ({totalItems})</span>
            <span>{totalAmount.toLocaleString('vi-VN')}đ</span>
          </button>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartItems={totalItems} onCartClick={() => setShowCart(true)} />

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm nhà hàng, món ăn..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-xl font-bold">Nhà hàng gần bạn</h2>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-orange-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => handleRestaurantClick(restaurant)}
              />
            ))}
          </div>
        )}
      </div>

      {showCart && (
        <CartModal
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onCheckout={handleCheckout}
          totalAmount={totalAmount}
        />
      )}

      {showCheckout && (
        <CheckoutModal
          onClose={() => setShowCheckout(false)}
          onConfirm={handleConfirmOrder}
          totalAmount={totalAmount}
        />
      )}
    </div>
  );
}

export default App;
