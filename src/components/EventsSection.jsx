
export default function EventsSection() {
  const events = [
    { id: 1, title: 'HOW WE COOKING', text: 'Узнайте секреты нашей кухни и мастерство шеф-поваров NTS.' },
    { id: 2, title: 'OUR BLOG', text: 'Полезные статьи, рецепты и гастрономические новости пиццерии.' },
    { id: 3, title: 'TWO PIZZA FOR 1 PRICE', text: 'Убойная акция: заказывай одну сочную пиццу, вторую забирай бесплатно.' },
    { id: 4, title: 'KITCHEN TOUR', text: 'Эксклюзивная экскурсия за кулисы нашей печи для всех желающих.' },
    { id: 5, title: 'FREE COFFEE FOR 3 PIZZA', text: 'Забирай бодрящий ароматный зерновой кофе в подарок при заказе от трех пицц.' },
    { id: 6, title: 'OUR INSTAGRAM', text: 'Следи за нашими сочными лайв-сторис и участвуй в розыгрышах каждую неделю.' },
  ];

  return (
    <section className="bg-[#120703] py-16 px-4 md:px-12 w-full flex flex-col items-center justify-center font-sans">
      <div className="container max-w-[1080px] w-full flex flex-col md:flex-row gap-12 items-start justify-between">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          {events.map((event) => (
            <div 
              key={event.id} 
              className="bg-[#1a0c07] p-6 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-between items-start min-h-[200px] w-full transition-transform duration-300 hover:scale-[1.02] hover:border-[#ff6b00]/20 group cursor-pointer text-left relative overflow-hidden"
            >
              <div className="z-10 w-full">
                <h3 className="text-lg font-black tracking-wider text-white font-sans max-w-[80%] uppercase leading-tight">
                  {event.title}
                </h3>
                <p className="text-[11px] text-gray-400 font-light mt-2 line-clamp-3 leading-relaxed max-w-[90%]">
                  {event.text}
                </p>
              </div>
              <button className="z-10 mt-6 px-8 py-2 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg shadow-[#ff6b00]/10 hover:opacity-95 transition-opacity cursor-pointer border-0 outline-none active:scale-95 flex items-center justify-center">
                More
              </button>
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
