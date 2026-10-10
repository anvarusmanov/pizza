import image from '../assets/review.svg';

export default function PopularBanner() {
  return (
    <section className="container w-full bg-[#1a0b05] px-6 md:px-12 py-8 flex justify-center">
      <div className="max-w-7xl w-full">
        <div className="relative w-full aspect-[21/9] sm:aspect-[3/1] md:h-[240px] rounded-[2rem] overflow-hidden bg-neutral-800 flex items-center justify-center">
          <img 
            src={image} 
            alt="Pizza Background" 
            className="absolute inset-0 w-full h-full object-cover z-0" 
          />
          <div className="absolute inset-0 w-full h-full bg-orange-950/40 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-black/50 z-10" />
          <div className="relative z-20 text-center px-4">
            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-wider">
              Most Popular Pizza
            </h2>
          </div>
          
        </div>
      </div>
    </section>
  );
}
