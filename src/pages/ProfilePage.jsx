import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { authStorage } from '../store/authStorage';

export default function ProfilePage() {
  const [user, setUser] = useState(() => authStorage.getUser());
  const [mode, setMode] = useState('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
   const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user?.email) {
      setOrders(authStorage.getOrders(user.email));
    } else {
      setOrders([]);
    }
  }, [user]);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    const saved = authStorage.registerOrLogin({ name, email, password });
    setUser(saved);
  };

  const handleLogout = () => {
    authStorage.logout();
    setUser(null);
  };

  const totalSpent = orders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#120703] py-14 px-4">
        <div className="max-w-md mx-auto bg-[#1a0c07] border border-white/10 rounded-3xl p-7 shadow-2xl text-white">
          <h1 className="text-2xl font-black uppercase text-center mb-2">
            {mode === 'register' ? 'Регистрация аккаунта' : 'Вход в аккаунт'}
          </h1>
          <p className="text-xs text-center text-gray-400 mb-6">
            Войдите, чтобы оформлять заказы и видеть историю покупок
          </p>

          <div className="grid grid-cols-2 gap-2 bg-black/40 p-1 rounded-xl mb-5 text-xs font-bold uppercase">
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-2.5 rounded-lg transition cursor-pointer border-0 ${
                mode === 'register' ? 'bg-[#ff6b00] text-white' : 'bg-transparent text-gray-400'
              }`}
            >
              Регистрация
            </button>
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2.5 rounded-lg transition cursor-pointer border-0 ${
                mode === 'login' ? 'bg-[#ff6b00] text-white' : 'bg-transparent text-gray-400'
              }`}
            >
              Вход
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            {mode === 'register' && (
              <div>
                <label className="block text-xs text-gray-400 mb-1">Ваше имя *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Анвар"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff6b00]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs text-gray-400 mb-1">Gmail / Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff6b00]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Пароль *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff6b00]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white font-bold uppercase tracking-wider text-xs transition cursor-pointer border-0"
            >
              {mode === 'register' ? 'Создать аккаунт' : 'Войти'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#120703] py-12 px-4 text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-[#1a0c07] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#ff6b00]/20 text-[#ff6b00] text-xs font-bold uppercase">
              Личный кабинет
            </span>
            <h1 className="text-2xl sm:text-3xl font-black">{user.name}</h1>
            <p className="text-sm text-gray-300">
              <span className="text-gray-500">Gmail:</span> {user.email}
            </p>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <span>
                <span className="text-gray-500">Пароль:</span>{' '}
                {showPassword ? user.password : '••••••••'}
              </span>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs text-[#ff6b00] hover:underline bg-transparent border-0 cursor-pointer"
              >
                {showPassword ? 'Скрыть' : 'Показать'}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-4">
            <div className="bg-black/40 border border-white/10 rounded-2xl px-5 py-3 text-left md:text-right">
              <p className="text-xs text-gray-400">Общая сумма заказов ({orders.length})</p>
              <p className="text-2xl font-black text-[#ff6b00]">
                {totalSpent.toFixed(0)} сом
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500 hover:text-white text-xs font-bold uppercase transition cursor-pointer border-0"
            >
              Выйти из аккаунта
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-black uppercase">История ваших заказов</h2>

          {orders.length === 0 ? (
            <div className="bg-[#1a0c07] border border-white/10 rounded-3xl p-10 text-center space-y-4">
              <p className="text-gray-400 text-sm">У вас пока нет оформленных заказов</p>
              <Link
                to="/menu"
                className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-wider no-underline"
              >
                Перейти в меню
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-[#1a0c07] border border-white/10 rounded-2xl p-5 space-y-3 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <span className="font-bold text-[#ff6b00]">Заказ №{order.id}</span>
                      <span className="text-xs text-gray-500 ml-3">{order.date}</span>
                    </div>
                    <span className="text-lg font-black text-white">
                      {Number(order.totalPrice).toFixed(0)} сом
                    </span>
                  </div>

                  <div className="text-xs text-gray-400 flex flex-wrap gap-4">
                    <span>Адрес: {order.address}</span>
                    <span>Телефон: {order.phone}</span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {order.items?.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-sm text-gray-200"
                      >
                        <span>
                          {item.title} × {item.count || 1}
                        </span>
                        <span className="text-gray-400">
                          {(Number(item.price) * Number(item.count || 1)).toFixed(0)} сом
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}