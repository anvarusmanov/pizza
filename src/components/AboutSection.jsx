import image from "../assets/review2.svg"
const mainPizzaImg = "https://unsplash.com";
const miniPizzasImg = "https://unsplash.com"; 

export default function AboutSection() {
  return (
    <section className="bg-[#120703] py-16 px-4 md:px-12 w-full flex flex-col items-center justify-center font-sans">
      <div className="container max-w-[1080px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col text-left gap-6 w-full order-2 lg:order-1">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase select-none">
            About us
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed max-w-[480px]">
            In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop the network in other major cities of Russia.
          </p>
          <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed max-w-[480px]">
            The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of employees, smoothly performing work in order to receive / prepare / form / deliver customer orders on time.
          </p>

        </div>
        <div className="w-full flex justify-center lg:justify-end order-1 lg:order-2 select-none relative group">
          <div className="w-full max-w-[480px] overflow-hidden">
            <img 
              src={image} 
              alt="Premium Pizza NTS" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 pointer-events-none" />
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
