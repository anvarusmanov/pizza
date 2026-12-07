import { useMemo, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from '../store/cartSlice';
import { authStorage } from '../store/authStorage';

const BASE_API_URL = 'https://mockapi.io';
const FALLBACK_PIZZA_IMG =
  'https://pexels.com';

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const { totalPrice, totalCount } = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => {
        const basePrice = item.price
          ? Number(item.price)
          : item.sizes && item.sizes.length > 0
            ? Number(item.sizes[0].price)
            : 0;

        const quantity = item.quantity || 1;
        acc.totalPrice += basePrice * quantity;
        acc.totalCount += quantity;
        return acc;
      },
      { totalPrice: 0, totalCount: 0 }
    );
  }, [cartItems]);

  const handleIncrement = useCallback(
    (id) => dispatch(incrementQuantity(id)),
    [dispatch]
  );

  const handleDecrement = useCallback(
    (id) => dispatch(decrementQuantity(id)),
    [dispatch]
  );

  const handleRemove = useCallback(
    (id) => dispatch(removeFromCart(id)),
    [dispatch]
  );

  const handleClearCart = useCallback(() => {
    if (window.confirm('Вы уверены, что хотите очистить корзину?')) {
      dispatch(clearCart());
    }
  }, [dispatch]);

  const handleOpenCheckout = () => {
    const user = authStorage.getUser();
    if (!user) {
      alert('Сначала войдите в аккаунт или зарегистрируйтесь, чтобы оформить заказ!');
      navigate('/profile');
      return;
    }
    setIsOrderModalOpen(true);
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const user = authStorage.getUser();
    if (!user) {
      navigate('/profile');
      return;
    }

    const formattedItems = cartItems.map((item) => {
      const unitPrice = item.price
        ? Number(item.price)
        : item.sizes && item.sizes.length > 0
          ? Number(item.sizes[0].price)
          : 0;

      return {
        title: item.selectedSize ? `${item.title} (${item.selectedSize})` : item.title,
        price: unitPrice,
        count: item.quantity || 1,
      };
    });

    authStorage.addOrder({
      userEmail: user.email,
      items: formattedItems,
      totalPrice,
      address: address.trim() || 'Самовывоз',
      phone: phone.trim() || 'Не указан',
    });

    dispatch(clearCart());
    setIsOrderModalOpen(false);
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-[#120703] text-white py-20 px-4 flex flex-col items-center justify-center text-center">
        <div className="bg-[#1a0c07] border border-white/10 rounded-3xl p-8 max-w-md w-full space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-[#ff6b00]/20 text-[#ff6b00] flex items-center justify-center mx-auto text-2xl font-black">
            ✓
          </div>
          <h2 className="text-2xl font-black uppercase">Заказ оформлен!</h2>
          <p className="text-sm text-gray-300">
            Ваш заказ успешно сохранён в истории профиля. Мы уже начали готовить вашу пиццу!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/profile"
              className="flex-1 py-3 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-wider rounded-full no-underline"
            >
              Мои заказы
            </Link>
            <Link
              to="/menu"
              className="flex-1 py-3 bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-full no-underline"
            >
              В меню
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#120703] text-white py-20 px-4 flex flex-col items-center justify-center text-center select-none">
        <span className="text-base text-gray-500 font-light mb-6">
          Корзина пока пуста, загляни в меню!
        </span>
        <Link
          to="/menu"
          className="px-8 py-3.5 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg no-underline transition active:scale-95"
        >
          Перейти в Меню
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#120703] text-white py-12 px-4 md:px-12 font-sans flex flex-col items-center">
      <div className="max-w-[800px] w-full mx-auto flex flex-col">
        <div className="flex justify-between items-center border-b border-white/5 pb-6 mb-8 w-full">
          <h1 className="text-3xl font-black uppercase tracking-wide text-white">
            Твой заказ
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400 uppercase tracking-wider">
              Товаров: {totalCount} шт.
            </span>
            <button
              type="button"
              onClick={handleClearCart}
              className="text-xs text-gray-500 hover:text-red-500 uppercase tracking-wider bg-transparent border-0 cursor-pointer transition"
            >
              Очистить
            </button>
          </div>
        </div>

        <div className="w-full space-y-4 text-left flex-1">
          {cartItems.map((item) => {
            const rawImg = item.image || '';
            const finalImgUrl = rawImg.startsWith('http')
              ? rawImg
              : `${BASE_API_URL}${rawImg.startsWith('/') ? '' : '/'}${rawImg}`;

            const currentItemPrice = item.price
              ? Number(item.price)
              : item.sizes && item.sizes.length > 0
                ? Number(item.sizes[0].price)
                : 0;

            return (
              <div
                key={item.id}
                className="bg-[#1a0c07] p-5 rounded-2xl border border-white/5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-white/10 transition group"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-neutral-900 flex-shrink-0 shadow-md">
                  <img
                    src={finalImgUrl}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_PIZZA_IMG;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0 text-center sm:text-left">
                  <h3 className="text-lg font-bold tracking-wide text-white truncate">
                    {item.title}
                  </h3>
                  {item.selectedSize && (
                    <span className="text-xs text-gray-400 mt-0.5">
                      Размер: {item.selectedSize}
                    </span>
                  )}
                  <span className="text-base font-black tracking-wide text-[#ff6b00] mt-1 block">
                    {(currentItemPrice * (item.quantity || 1)).toFixed(0)} сом
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-white/5 px-3 py-1 rounded-full border border-white/5 select-none">
                  <button
                    type="button"
                    onClick={() => handleDecrement(item.id)}
                    className="text-gray-400 hover:text-white font-bold text-sm border-0 bg-transparent cursor-pointer px-1 outline-none transition active:scale-75"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-white min-w-[16px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleIncrement(item.id)}
                    className="text-[#ff6b00] hover:text-[#ff8c00] font-bold text-sm border-0 bg-transparent cursor-pointer px-1 outline-none transition active:scale-75"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  className="text-xs text-gray-500 hover:text-red-500 uppercase tracking-widest font-medium transition cursor-pointer border-0 bg-transparent outline-none underline"
                >
                  Удалить
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-gray-400 uppercase tracking-wider block">
              Итого к оплате
            </span>
            <span className="text-2xl font-black text-[#ff6b00]">
              {totalPrice.toFixed(0)} сом
            </span>
          </div>

          <button
            type="button"
            onClick={handleOpenCheckout}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg border-0 cursor-pointer transition active:scale-95"
          >
            Оформить заказ
          </button>
        </div>
      </div>

      {isOrderModalOpen && (
        <div
          onClick={() => setIsOrderModalOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1a0c07] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h2 className="text-xl font-black uppercase tracking-wide text-white">
                Оформление заказа
              </h2>
              <button
                type="button"
                onClick={() => setIsOrderModalOpen(false)}
                className="text-gray-400 hover:text-white text-2xl bg-transparent border-0 cursor-pointer leading-none"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleConfirmOrder} className="space-y-4 text-left">
              <div>
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-1.5">
                  Адрес доставки *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="г. Ош, ул. Курманжан Датка, 12"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff6b00]"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-1.5">
                  Телефон для связи *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+996 (555) 12-34-56"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff6b00]"
                />
              </div>

              <div className="pt-2 flex justify-between items-center text-sm text-gray-300 border-t border-white/10">
                <span>Итого к оплате:</span>
                <span className="text-lg font-black text-[#ff6b00]">
                  {totalPrice.toFixed(0)} сом
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-xs font-bold uppercase tracking-widest rounded-full border-0 cursor-pointer transition active:scale-95"
              >
                Подтвердить заказ
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
