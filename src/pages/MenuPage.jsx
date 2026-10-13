import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import api from '../api/axios';

export default function MenuPage() {
    const dispatch = useDispatch();

    const [foods, setFoods] = useState([]);
    const [filteredFoods, setFilteredFoods] = useState([]);
    const [activeCategory, setActiveCategory] = useState('all');
    const [loading, setLoading] = useState(true);

    const [quantities, setQuantities] = useState({});

    const categories = [
        { id: 'all', title: 'Все пиццы' },
        { id: 'meat', title: 'Мясные' },
        { id: 'spicy', title: 'Острые' },
        { id: 'veg', title: 'Вегетарианские' }
    ];

    useEffect(() => {
        api.get('/food/')
            .then((res) => {
                const allFood = res.data.results || res.data || [];
                setFoods(allFood);
                setFilteredFoods(allFood);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Ошибка деплоя данных меню:', err);
                setLoading(false);
            });
    }, []);

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId);
        if (categoryId === 'all') {
            setFilteredFoods(foods);
        } else {
            const filtered = foods.filter(item => item.category === categoryId);
            setFilteredFoods(filtered);
        }
    };

    const handleIncreaseLocal = (id) => {
        setQuantities(prev => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
    };

    const handleDecreaseLocal = (id) => {
        setQuantities(prev => ({ ...prev, [id]: (prev[id] || 1) > 1 ? prev[id] - 1 : 1 }));
    };

    return (
        <div className="min-h-screen bg-[#120703] text-white py-16 px-4 md:px-12 font-sans flex flex-col items-center">
            <div className="max-w-7xl w-full mx-auto">
                <div className="text-center mb-12 select-none">
                    <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-white">
                        Полное <span className="text-[#ff6b00]">Меню</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-gray-400 font-light mt-3 max-w-md mx-auto leading-relaxed">
                        Выбирай лучшие сочные пиццы в Оше на оригинальном тесте, настроенные напрямую под Redux Toolkit Склад!
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 mb-12 select-none">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleCategoryChange(cat.id)}
                            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer border outline-none active:scale-95 ${activeCategory === cat.id
                                    ? 'bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white border-transparent shadow-lg shadow-[#ff6b00]/10'
                                    : 'bg-white/5 text-gray-400 border-white/5 hover:text-white hover:border-white/10'
                                }`}
                        >
                            {cat.title}
                        </button>
                    ))}
                </div>
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="w-full h-[460px] bg-[#1a0c07] animate-pulse rounded-3xl border border-white/5" />
                        ))}
                    </div>
                ) : filteredFoods.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 items-start">
                        {filteredFoods.map((item) => {
                            const currentQty = quantities[item.id] || 1;
                            const rawImg = item.image || '';
                            const finalImgUrl = rawImg.startsWith('http')
                                ? rawImg
                                : `https://pythonanywhere.com${rawImg.startsWith('/') ? '' : '/'}${rawImg}`;

                            return (
                                <div key={item.id} className="bg-[#1a0c07] p-5 rounded-3xl border border-white/5 shadow-xl flex flex-col items-center text-center justify-between min-h-[460px] hover:scale-[1.02] transition-transform duration-300 group">
                                    <div className="w-full aspect-square rounded-2xl overflow-hidden bg-neutral-900 flex items-center justify-center relative shadow-lg flex-shrink-0">
                                        <img
                                            src={finalImgUrl || "https://unsplash.com"}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>

                                    <div className="flex flex-col items-center w-full mt-4 flex-1">
                                        <h3 className="text-lg font-bold tracking-wide text-white truncate max-w-full">
                                            {item.title}
                                        </h3>
                                        <p className="text-[11px] text-gray-400 font-light mt-2 line-clamp-2 leading-relaxed text-center px-1">
                                            {item.description || "Начинка: соус томатный, сыр моцарелла, пепперони, ароматные специи."}
                                        </p>
                                        <div className="flex items-center justify-center gap-3 my-4">
                                            <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-medium cursor-pointer hover:border-[#ff6b00] transition select-none">22</span>
                                            <span className="w-7 h-7 rounded-full bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] flex items-center justify-center text-[10px] text-white font-bold cursor-pointer shadow-md select-none">28</span>
                                            <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-medium cursor-pointer hover:border-[#ff6b00] transition select-none">33</span>
                                        </div>
                                    </div>
                                    <div className="w-full flex flex-col gap-4 mt-5 pt-4 border-t border-white/5">
                                        <div className="flex justify-between items-center w-full px-1">
                                            <span className="text-base font-black tracking-wide text-[#ff6b00]">
                                                {item.sizes && item.sizes.length > 0
                                                    ? `${Number(item.sizes[0].price).toFixed(0)} сом`
                                                    : "250 сом"}
                                            </span>

                                            {/* Каунтер штучности +/- */}
                                            <div className="flex items-center gap-2 bg-white/5 px-2.5 py-1 rounded-full border border-white/5 select-none">
                                                <button type="button" onClick={() => handleDecreaseLocal(item.id)} className="text-gray-400 hover:text-white text-xs border-0 bg-transparent outline-none cursor-pointer p-0.5 active:scale-75 transition">-</button>
                                                <span className="text-xs font-bold min-w-[12px] text-center text-white">{currentQty}</span>
                                                <button type="button" onClick={() => handleIncreaseLocal(item.id)} className="text-[#ff6b00] hover:text-[#ff8c00] text-xs border-0 bg-transparent outline-none cursor-pointer p-0.5 active:scale-75 transition">+</button>
                                            </div>
                                        </div>

                                        {/* Главная кнопка заказа: Отправляет товар напрямую на Склад Redux */}
                                        <button
                                            type="button"
                                            onClick={() => dispatch(addToCart({ ...item, quantity: currentQty }))}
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
                    <div className="text-center text-gray-500 py-20 font-light select-none bg-[#1a0c07] rounded-3xl border border-white/5">
                        В данной категории пиццы пока не деплоились 🍕
                    </div>
                )}

            </div>
        </div>
    );
}
