import React from 'react';

interface User {
  name: string;
  role: string;
}

interface HeaderProps {
  cartCount: number;
  user: User | null;
  onCartClick: () => void;
  onMenuClick: () => void;
  onAdminClick: () => void;
  onLoginClick: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, user, onCartClick, onMenuClick, onAdminClick, onLoginClick, onLogout }) => {
  return (
    <header className="bg-red-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
        <button onClick={onMenuClick} className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-2xl sm:text-3xl">🍕</span>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold">PizzaDelivery</h1>
        </button>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onAdminClick}
            className="text-sm bg-white/20 px-2 sm:px-3 py-1.5 rounded-lg hover:bg-white/30"
          >
            <span className="sm:hidden">🛠</span>
            <span className="hidden sm:inline">🛠 Заказы</span>
          </button>
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-1.5 sm:gap-2 bg-white/20 px-3 sm:px-4 py-2 rounded-lg hover:bg-white/30"
          >
            <span className="text-lg sm:text-base">🛒</span>
            <span className="hidden sm:inline text-sm">Корзина</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold hidden sm:inline">{user.name}</span>
              <button
                onClick={onLogout}
                className="text-sm bg-white/20 px-2 sm:px-3 py-1.5 rounded-lg hover:bg-white/30"
              >
                🚪
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="text-sm bg-white/20 px-2 sm:px-3 py-1.5 rounded-lg hover:bg-white/30"
            >
              <span className="sm:hidden">👤</span>
              <span className="hidden sm:inline">👤 Войти</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
