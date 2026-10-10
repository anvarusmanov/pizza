import image from "../assets/pizza.svg"
import image2 from "../assets/pizza2.svg"

export default function PizzaHero() {
  return (
    <section className="min-h-screen bg-[#1a0b05] text-white flex items-center justify-center p-6 md:p-12 font-sans">
      <div className="container max-w-7xl w-full flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            The Fastest <br />
            Pizza <span className="text-[#ff6b00]">⚡</span> Delivery
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-md leading-relaxed">
            We will deliver juicy pizza for your family in 30 minutes, if the courier is late – <span className="text-white font-medium">pizza is free!</span>
          </p>
          <div className="space-y-3">
            <span className="text-sm font-medium text-gray-400 uppercase tracking-wider block">
              Cooking process:
            </span>
            <div className="relative w-full max-w-[320px] aspect-video bg-neutral-800 rounded-2xl overflow-hidden border flex items-center justify-center group cursor-pointer">
              <span className="text-xs absolute inset-0 flex items-center justify-center"></span>
              <button className="relative z-10 w-12 h-12 bg-[#ff6b00] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="px-8 py-3.5 bg-orange-500 text-white font-bold rounded-full shadow-lg shadow-[#ff6b00]/20 hover:opacity-90 transition-opacity">
              To order
            </button>
            <button className="cursor-pointer px-8 py-3.5 bg-transparent border-2 border-[#ff6b00] text-[#ff6b00] font-bold rounded-full hover:bg-[#ff6b00] hover:text-white transition-all">
              Pizza-Menu
            </button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end w-full">
          <div className="w-full max-w-[500px] aspect-[4/5] flex flex-col justify-between shadow-xl relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white/60 font-medium text-center ">
                <img src={image} alt="" />
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
