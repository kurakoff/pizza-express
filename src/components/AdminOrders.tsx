import React, { useState, useEffect } from 'react';

interface Order {
  id: number;
  customer_name: string;
  phone: string;
  address: string;
  total: number;
  items: string;
  status: string;
  created_at: string;
}

interface AdminOrdersProps {
  onBack: () => void;
}

const AdminOrders: React.FC<AdminOrdersProps> = ({ onBack }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">🛠 Заказы</h2>
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700 text-sm sm:text-base">
          ← Назад
        </button>
      </div>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center py-8 sm:py-10">Пока нет заказов</p>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-xl shadow-md p-4 sm:p-6">
              <div className="flex items-start sm:items-center justify-between mb-3 flex-col sm:flex-row gap-1 sm:gap-0">
                <span className="text-xs sm:text-sm text-gray-400">
                  Заказ #{order.id} · {new Date(order.created_at).toLocaleString('ru-RU')}
                </span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                  {order.status === 'pending' ? 'Ожидает' : order.status}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                <div>
                  <p><span className="font-semibold">Клиент:</span> {order.customer_name}</p>
                  <p><span className="font-semibold">Телефон:</span> {order.phone}</p>
                </div>
                <div>
                  <p><span className="font-semibold">Адрес:</span> {order.address}</p>
                  <p><span className="font-semibold">Сумма:</span> {order.total} ₽</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t text-xs sm:text-sm text-gray-600">
                <span className="font-semibold">Состав:</span>{' '}
                {JSON.parse(order.items).map((i: any) => `${i.name} ×${i.quantity}`).join(', ')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
