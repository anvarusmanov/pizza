import image from "../assets/review2.svg"

export default function AboutPage() {
  // Реальная статистика твоего проекта Pizzashop
  const stats = [
    { value: '100%', label: 'Халяль', desc: 'Готовим только из свежего халяльного мяса и чистых продуктов.' },
    { value: '30 мин', label: 'Доставка', desc: 'Быстро везем заказ в любую точку Оша, чтобы пицца не остыла.' },
    { value: '1000+', label: 'Заказов', desc: 'Нам доверяют семьи по всему городу.' },
  ];

  return (
    <div className="min-h-screen bg-[#120703] text-white py-16 px-4 md:px-12 font-sans flex flex-col items-center">
      <div className="max-w-5xl w-full mx-auto">
        
        {/* ХЕДЕР СТРАНИЦЫ */}
        <div className="text-center mb-16 select-none">
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider text-white">
            Пару слов <span className="text-[#ff6b00]">о нас</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-light mt-3 max-w-md mx-auto leading-relaxed">
            Простая история о том, кто мы такие, как мы работаем и почему нам доверяют.
          </p>
        </div>

        {/* ГЛАВНЫЙ БЛОК: КТО МЫ ТАКИЕ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="w-full md:aspect-square overflow-hidden">
            <img 
              src={image} 
              alt="Pizzashop Team" 
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#ff6b00] font-black mb-2 block">Наш подход</span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wide mb-6 leading-tight">
              Делаем на совесть — <span className="text-[#ff6b00]">для каждого клиента</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-4">
              Pizzashop — это место, созданное с одной целью: готовить по-настоящему вкусную и честную еду. Мы не экономим на продуктах, используем только лучшее тесто, сочные томаты и проверенные ингредиенты. Весь процесс отлажен так, чтобы твой заказ собирался моментально и без задержек.
            </p>
            <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
              Для нашей команды на первом месте стоит мужская дисциплина, порядок в делах и уважение. Мы хотим, чтобы каждый житель Оша мог в два клика выбрать любимую горячую пиццу и получить её точно в срок. Никакой лишней суеты, никаких сбоев — только чистая работа и забота о качестве.
            </p>
          </div>
        </div>

        {/* КАРТОЧКИ СТАТИСТИКИ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 select-none">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#1a0c07] p-6 rounded-3xl border border-white/5 shadow-xl text-center flex flex-col items-center justify-center">
              <span className="text-3xl sm:text-4xl font-black text-[#ff6b00] tracking-tight bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] bg-clip-text text-transparent">
                {stat.value}
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mt-3 mb-2">
                {stat.label}
              </h3>
              <p className="text-[11px] text-gray-400 font-light leading-relaxed max-w-[200px]">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
