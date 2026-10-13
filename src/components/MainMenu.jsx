import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Link } from 'react-router-dom';
import api from "../api/axios";

export default function MainMenu() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    api.get('/food/')
      .then((res) => {
        const allFood = res.data.results || res.data || [];
        setFoods(allFood.slice(0, 4));
        setLoading(false);
      })
      .catch((err) => {
        console.error('Ошибка при загрузке меню еды:', err);
        setLoading(false);
      });
  }, []);

  const handleIncreaseLocal = (id) => {
    setQuantities(prev => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const handleDecreaseLocal = (id) => {
    setQuantities(prev => ({ ...prev, [id]: (prev[id] || 1) > 1 ? prev[id] - 1 : 1 }));
  };

  return (
    <section className="py-16 bg-[#1a0b05] text-white flex flex-col items-center justify-center p-6 md:p-12 font-sans">
      <div className="container max-w-7xl w-full">
        <h2 className="text-3xl sm:text-4xl font-black text-left mb-12 tracking-tight uppercase select-none text-[#ff6b00]">
          Меню
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-full aspect-[3/4] bg-neutral-800 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : foods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full items-start">
            {foods.map((item) => {
              const currentQty = quantities[item.id] || 1;
              const rawImg = item.image || '';
              const finalImgUrl = rawImg.startsWith('http')
                ? rawImg
                : `https://tynybekfood.pythonanywhere.com${rawImg.startsWith('/') ? '' : '/'}${rawImg}`;

              return (
                <div key={item.id} className="bg-[#1a0c07] p-5 rounded-3xl border border-white/5 shadow-2xl flex flex-col items-center text-center justify-between min-h-[460px] group transition-all duration-300 hover:border-[#ff6b00]/30 hover:scale-[1.02]">
                  <Link to={`/food/${item.id}`} className="w-36 h-36 aspect-square rounded-2xl overflow-hidden flex items-center justify-center bg-neutral-900/50 relative shadow-lg cursor-pointer block">
                    <img
                      src={finalImgUrl || "https://unsplash.com"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="flex flex-col items-center w-full mt-4 flex-1">
                    <Link to={`/food/${item.id}`} className="no-underline hover:text-[#ff6b00] transition">
                      <h3 className="text-xl font-bold tracking-wide text-white truncate max-w-full">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-[11px] text-gray-400 font-light mt-2 line-clamp-2 leading-relaxed text-center px-1">
                      {item.description || "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat."}
                    </p>

                    <div className="flex items-center justify-center gap-3 my-4">
                      <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-medium cursor-pointer hover:border-[#ff6b00] transition select-none">22</span>
                      <span className="w-7 h-7 rounded-full bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] flex items-center justify-center text-[10px] text-white font-bold cursor-pointer shadow-md select-none">28</span>
                      <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-medium cursor-pointer hover:border-[#ff6b00] transition select-none">33</span>
                    </div>

                    <button className="px-5 py-1.5 border border-[#ff6b00]/40 hover:border-[#ff6b00] text-[#ff6b00] text-[10px] uppercase font-bold tracking-wider rounded-full bg-transparent transition cursor-pointer outline-none active:scale-95">
                      + Ingredients
                    </button>
                  </div>

                  <div className="w-full flex flex-col gap-4 mt-5 pt-4 border-t border-white/5">
                    <div className="flex justify-between items-center w-full px-1">
                      <span className="text-base font-black tracking-wide text-[#ff6b00]">
                        {item.sizes && item.sizes.length > 0
                          ? `${(Number(item.sizes[0].price) * currentQty).toFixed(0)} сом`
                          : `${(Number(item.price || 0) * currentQty).toFixed(0)} сом`}
                      </span>

                      <div className="flex items-center gap-2 bg-white/5 px-2.5 py-1 rounded-full border border-white/5 select-none">
                        <button onClick={() => handleDecreaseLocal(item.id)} className="text-gray-400 hover:text-white text-xs border-0 bg-transparent outline-none cursor-pointer p-0.5 active:scale-75 transition">-</button>
                        <span className="text-xs font-bold min-w-[12px] text-center text-white">{currentQty}</span>
                        <button onClick={() => handleIncreaseLocal(item.id)} className="text-[#ff6b00] hover:text-[#ff8c00] text-xs border-0 bg-transparent outline-none cursor-pointer p-0.5 active:scale-75 transition">+</button>
                      </div>
                    </div>
                    {/* ВМЕСТО СТАРЕЙ КНОПКИ ЗАМЕНЯЙ ONCLICK НА ЭТОТ СЕНИОРСКИЙ ВАРИАНТ: */}

                    <button
                      type="button"
                      onClick={() => {
                        // Вытаскиваем цену базового размера из массива sizes бэкенда
                        const finalPrice = item.sizes && item.sizes.length > 0
                          ? Number(item.sizes[0].price)
                          : Number(item.price || 0);

                        // Деплоим на Склад Redux чистый объект с точным каунтером количества!
                        dispatch(addToCart({
                          id: item.id,
                          title: item.title,
                          image: item.image,
                          description: item.description,
                          price: finalPrice,
                          sizes: item.sizes,
                          quantity: currentQty // Передаем точное количество со стейта MenuPage (3 или 4 шт)
                        }));
                      }}
                      className="w-full py-3.5 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] hover:opacity-95 text-white text-xs font-bold uppercase tracking-widest rounded-full transition active:scale-[0.98] cursor-pointer border-0 outline-none shadow-lg shadow-[#ff6b00]/10"
                    >
                      Order Now
                    </button>


                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-10 w-full font-light">
            Menu пустует.
          </div>
        )}
      </div>
    </section>
  );
}
