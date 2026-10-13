import React, { useState } from 'react';
// Импортируем твой готовый секшн мероприятий (проверь правильность пути к файлу!)
import EventSection from '../components/EventsSection'; 

export default function EventsPage() {
  // Локальный стейт для формы бронирования столов
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Имитация отправки логов на бэкенд tynybekfood
    console.log('Данные бронирования стола отправлены:', formData);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#120703] text-white py-16 px-4 md:px-12 font-sans flex flex-col items-center">
      <div className="max-w-7xl w-full mx-auto">
        
        {/* ХЕДЕР СТРАНИЦЫ МЕРОПРИЯТИЙ */}
        <div className="text-center mb-12 select-none">
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-white">
            Наши <span className="text-[#ff6b00]">События</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-light mt-3 max-w-md mx-auto leading-relaxed">
            Проводи лучшие праздники, свадьбы и пацанские встречи в уютной атмосфере Pizzashop в Оше!
          </p>
        </div>

        {/* ПОВТОРНОЕ ИСПОЛЬЗОВАНИЕ ТВОЕГО ГОТОВОГО КОМПОНЕНТА */}
        <div className="w-full mb-16 bg-[#1a0c07] rounded-3xl p-2 border border-white/5 shadow-2xl">
          <EventSection />
        </div>

        {/* ДОПОЛНИТЕЛЬНЫЙ БЛОК: СЕНЬОРСКАЯ ФОРМА БРОНИРОВАНИЯ СТОЛОВ */}
        <div className="max-w-xl mx-auto bg-[#1a0c07] p-8 rounded-3xl border border-white/5 shadow-xl">
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wide text-center mb-6 text-white">
            Забронировать <span className="text-[#ff6b00]">Стол / Банкет</span>
          </h2>

          {submitted ? (
            <div className="text-center py-8 text-green-400 font-medium select-none bg-green-500/5 rounded-2xl border border-green-500/10">
              🎉 Твой запрос успешно задеплоен! Менеджер свяжется с тобой в Телеге.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Ваше имя</label>
                <input 
                  type="text" 
                  required
                  placeholder="Анвар"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-gray-600 outline-none focus:border-[#ff6b00] transition"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Номер телефона</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+996 (___) __-__-__"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-gray-600 outline-none focus:border-[#ff6b00] transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Количество гостей</label>
                  <select 
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    className="w-full bg-[#1a0c07] border border-white/10 rounded-xl p-3.5 text-xs text-white outline-none focus:border-[#ff6b00] transition cursor-pointer"
                  >
                    <option value="2">2 человека</option>
                    <option value="4">4 человека</option>
                    <option value="10">Банкет (10+)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Дата события</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-white outline-none focus:border-[#ff6b00] transition cursor-pointer"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] hover:opacity-95 text-white text-xs font-bold uppercase tracking-widest rounded-full transition active:scale-98 cursor-pointer border-0 outline-none shadow-lg shadow-[#ff6b00]/10 mt-4"
              >
                Отправить заявку
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
