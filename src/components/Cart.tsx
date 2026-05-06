import React from 'react';

interface CartItem {
  pizza: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  total: number;
  onUpdateQuantity: (pizzaId: number, quantity: number) => void;
  onRemove: (pizzaId: number) => void;
  onCheckout: () => void;
  onBack: () => void;
}

const Cart: React.FC<CartProps> = ({ items, total, onUpdateQuantity, onRemove, onCheckout, onBack }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 sm:py-20">
        <div className="text-5xl sm:text-6xl mb-4">🛒</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Корзина пуста</h2>
        <p className="text-gray-500 mb-6">Добавьте пиццы из меню</p>
        <button
          onClick={onBack}
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700"
        >
          В меню
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">🛒 Корзина</h2>
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 text-sm sm:text-base">
          ← Назад
        </button>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {items.map(item => (
          <div
            key={item.pizza.id}
            className="bg-white rounded-xl shadow-md p-3 sm:p-4 flex items-center gap-2 sm:gap-4"
          >
            <img
              src={item.pizza.image}
              alt={item.pizza.name}
              className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{item.pizza.name}</h3>
              <p className="text-red-600 font-bold text-sm sm:text-base">{item.pizza.price} ₽</p>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                onClick={() => onUpdateQuantity(item.pizza.id, item.quantity - 1)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold hover:bg-gray-300 text-sm"
              >
                -
              </button>
              <span className="font-semibold text-base sm:text-lg w-5 sm:w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => onUpdateQuantity(item.pizza.id, item.quantity + 1)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold hover:bg-gray-300 text-sm"
              >
                +
              </button>
            </div>
            <div className="text-right min-w-[60px] sm:min-w-[80px]">
              <p className="font-bold text-gray-800 text-sm sm:text-base">{item.pizza.price * item.quantity} ₽</p>
            </div>
            <button
              onClick={() => onRemove(item.pizza.id)}
              className="text-red-500 hover:text-red-700 ml-1 sm:ml-2 text-sm"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 sm:mt-8 bg-white rounded-xl shadow-md p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg sm:text-xl font-semibold">Итого:</span>
          <span className="text-xl sm:text-2xl font-bold text-red-600">{total} ₽</span>
        </div>
        <button
          onClick={onCheckout}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-base sm:text-lg hover:bg-green-700"
        >
          Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default Cart;
