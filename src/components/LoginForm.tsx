import React, { useState } from 'react';

interface LoginFormProps {
  onLogin: (user: { name: string; role: string }) => void;
  onBack: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onBack }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const endpoint = isRegister ? '/api/register' : '/api/login';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Ошибка');
        return;
      }

      onLogin({ name: data.name, role: data.role });
    } catch {
      setError('Ошибка соединения');
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-8 sm:mt-16">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          {isRegister ? '📝 Регистрация' : '🔑 Вход'}
        </h2>
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 text-sm sm:text-base">
          ← Назад
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-4 sm:p-6 space-y-3 sm:space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Имя</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Ваше имя"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Телефон</label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="+7 (999) 123-45-67"
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <button
          type="submit"
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold text-base hover:bg-red-700"
        >
          {isRegister ? 'Зарегистрироваться' : 'Войти'}
        </button>

        <p className="text-center text-sm text-gray-500">
          {isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
          <button
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="text-red-600 hover:underline font-semibold"
          >
            {isRegister ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
