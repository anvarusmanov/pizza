import React from 'react';
import { Link } from 'react-router-dom';

export default function CartPage({ cartItems, onIncrement, onDecrement, onRemove, onClear }) {
  const totalPrice = cartItems.reduce((sum, item) => sum + (Number(item.price) * (item.quantity || 1)), 0);

  return (
    <div className="min-h-screen bg-[#120703] text-white py-12 px-4 md:px-12 font-sans flex flex-col items-center">
      <div className="max-w-[800px] w-full mx-auto flex flex-col">
        <div className="flex justify-between items-center border-b border-white/5 pb-6 mb-8 w-full">
          <h1 className="text-3xl font-black uppercase tracking-wide text-white">
            Твой заказ
          </h1>
          <span className="bg-[#ff6b00] text-white text-xs font-black px-3 py-1 rounded-full">
            Позиций: {cartItems.length}
          </span>
        </div>
        <div className="w-full space-y-4 text-left flex-1">
          {cartItems.length > 0 ? (
            cartItems.map((item) => {
              const rawImg = item.image || '';
              const finalImgUrl = rawImg.startsWith('http') 
                ? rawImg 
                : `https://pythonanywhere.com${rawImg.startsWith('/') ? '' : '/'}${rawImg}`;

              return (
                <div key={item.id} className="bg-[#1a0c07] p-5 rounded-2xl border border-white/5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-white/10 transition">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-neutral-900 flex-shrink-0 shadow-md">
                    <img src={finalImgUrl} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 text-center sm:text-left">
                    <h3 className="text-lg font-bold tracking-wide text-white truncate">
                      {item.title}
                    </h3>
                    <span className="text-sm text-[#ff6b00] font-black mt-0.5">
                      {Number(item.price).toFixed(0)} сом
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/5 px-3 py-1 rounded-full border border-white/5 select-none">
                    <button 
                      onClick={() => onDecrement(item.id)}
                      className="text-gray-400 hover:text-white font-bold text-sm border-0 bg-transparent cursor-pointer px-1 outline-none"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-white min-w-[16px] text-center">
                      {item.quantity || 1}
                    </span>
                    <button 
                      onClick={() => onIncrement(item.id)}
                      className="text-[#ff6b00] hover:text-[#ff8c00] font-bold text-sm border-0 bg-transparent cursor-pointer px-1 outline-none"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => onRemove(item.id)}
                    className="text-xs text-gray-500 hover:text-red-500 uppercase tracking-widest font-medium transition cursor-pointer border-0 bg-transparent outline-none underline underline-offset-4"
                  >
                    Удалить
                  </button>
                </div>
              );
            })
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center select-none w-full bg-[#1a0c07] rounded-3xl border border-white/5">
              <span className="text-base text-gray-500 font-light mb-6">
                Твоя корзина пока пуста. Загляни в меню! 🍕
              </span>
              <Link to="/" className="px-8 py-3.5 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg no-underline transition active:scale-95">
                Назад в Меню
              </Link>
            </div>
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="w-full bg-[#1a0c07] p-6 rounded-3xl border border-white/5 mt-8 flex flex-col sm:flex-row justify-between items-center gap-6 text-left shadow-xl">
            <div>
              <span className="text-xs text-gray-400 font-light uppercase tracking-wider block">
                Сумма к оплате:
              </span>
              <span className="text-3xl font-black text-white tracking-wide mt-1 block">
                {totalPrice.toFixed(0)} сом
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center">
              <button 
                onClick={onClear}
                className="text-xs text-gray-500 hover:text-white uppercase tracking-wider font-medium border-0 bg-transparent outline-none transition cursor-pointer order-2 sm:order-1"
              >
                Очистить всё
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-widest rounded-full transition active:scale-[0.98] cursor-pointer border-0 outline-none shadow-lg shadow-[#ff6b00]/10 order-1 sm:order-2">
                Оформить заказ
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
