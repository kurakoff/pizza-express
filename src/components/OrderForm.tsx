import React, { useState } from 'react';

interface OrderFormProps {
  total: number;
  onSubmit: (name: string, phone: string, address: string) => void;
  onBack: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ total, onSubmit, onBack }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(name, phone, address);
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">📝 Оформление заказа</h2>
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

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Адрес доставки</label>
          <textarea
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Улица, дом, квартира"
          />
        </div>

        <div className="border-t pt-3 sm:pt-4">
          <div className="flex items-center justify-between text-base sm:text-lg">
            <span className="font-semibold">Сумма заказа:</span>
            <span className="font-bold text-red-600">{total} ₽</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-base sm:text-lg hover:bg-green-700"
        >
          ✅ Подтвердить заказ
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
