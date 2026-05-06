import React from 'react';

interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  ingredients: string;
}

interface PizzaCatalogProps {
  pizzas: Pizza[];
  onAddToCart: (pizza: Pizza) => void;
}

const PizzaCatalog: React.FC<PizzaCatalogProps> = ({ pizzas, onAddToCart }) => {
  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">🍕 Наше меню</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {pizzas.map(pizza => (
          <div
            key={pizza.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="bg-orange-50 p-3 sm:p-4 flex items-center justify-center h-32 sm:h-44">
              <img
                src={pizza.image}
                alt={pizza.name}
                className="w-24 h-24 sm:w-32 sm:h-32 object-contain"
              />
            </div>
            <div className="p-3 sm:p-4">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">{pizza.name}</h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2">{pizza.description}</p>
              <p className="text-xs text-gray-400 mt-2 hidden sm:block">{pizza.ingredients}</p>
              <div className="flex items-center justify-between mt-3 sm:mt-4">
                <span className="text-lg sm:text-xl font-bold text-red-600">{pizza.price} ₽</span>
                <button
                  onClick={() => onAddToCart(pizza)}
                  className="bg-red-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-red-700"
                >
                  В корзину
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PizzaCatalog;
