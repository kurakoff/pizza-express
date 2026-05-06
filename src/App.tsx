import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PizzaCatalog from './components/PizzaCatalog';
import Cart from './components/Cart';
import OrderForm from './components/OrderForm';
import AdminOrders from './components/AdminOrders';
import LoginForm from './components/LoginForm';

interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  ingredients: string;
}

interface CartItem {
  pizza: Pizza;
  quantity: number;
}

interface User {
  name: string;
  role: string;
}

type Page = 'menu' | 'cart' | 'order' | 'admin' | 'login';

const App: React.FC = () => {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [page, setPage] = useState<Page>('menu');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch('/api/pizzas')
      .then(res => res.json())
      .then(data => setPizzas(data));
  }, []);

  const addToCart = (pizza: Pizza) => {
    setCart(prev => {
      const existing = prev.find(item => item.pizza.id === pizza.id);
      if (existing) {
        return prev.map(item =>
          item.pizza.id === pizza.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { pizza, quantity: 1 }];
    });
  };

  const removeFromCart = (pizzaId: number) => {
    setCart(prev => prev.filter(item => item.pizza.id !== pizzaId));
  };

  const updateQuantity = (pizzaId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(pizzaId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.pizza.id === pizzaId ? { ...item, quantity } : item
      )
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.pizza.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOrderSubmit = async (customerName: string, phone: string, address: string) => {
    const items = cart.map(item => ({
      id: item.pizza.id,
      name: item.pizza.name,
      price: item.pizza.price,
      quantity: item.quantity,
    }));

    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: customerName,
        phone,
        address,
        items,
        total: cartTotal,
      }),
    });

    setCart([]);
    setOrderSuccess(true);
    setPage('order');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartCount={cartCount}
        user={user}
        onCartClick={() => setPage('cart')}
        onMenuClick={() => { setPage('menu'); setOrderSuccess(false); }}
        onAdminClick={() => setPage('admin')}
        onLoginClick={() => setPage('login')}
        onLogout={() => setUser(null)}
      />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {page === 'menu' && (
          <PizzaCatalog pizzas={pizzas} onAddToCart={addToCart} />
        )}

        {page === 'cart' && (
          <Cart
            items={cart}
            total={cartTotal}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onCheckout={() => setPage('order')}
            onBack={() => setPage('menu')}
          />
        )}

        {page === 'order' && (
          orderSuccess ? (
            <div className="text-center py-12 sm:py-20">
              <div className="text-5xl sm:text-6xl mb-4">🎉</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Спасибо за заказ!</h2>
              <p className="text-gray-600 mb-6">Мы уже начали готовить вашу пиццу 🍕</p>
              <button
                onClick={() => { setPage('menu'); setOrderSuccess(false); }}
                className="bg-red-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-red-700"
              >
                Вернуться в меню
              </button>
            </div>
          ) : (
            <OrderForm
              total={cartTotal}
              onSubmit={handleOrderSubmit}
              onBack={() => setPage('cart')}
            />
          )
        )}

        {page === 'admin' && <AdminOrders onBack={() => setPage('menu')} />}

        {page === 'login' && (
          <LoginForm
            onLogin={(u) => { setUser(u); setPage('menu'); }}
            onBack={() => setPage('menu')}
          />
        )}
      </main>
    </div>
  );
};

export default App;
