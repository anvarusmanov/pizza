import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0f0603] w-full text-white pt-16 pb-8 px-4 md:px-12 font-sans border-t border-white/5">
      <div className="max-w-[1080px] w-full mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-start w-full text-left">
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
            <Link to="/" className="text-2xl font-black text-[#ff6b00] tracking-tight no-underline select-none">
              pizzashop
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider select-none mb-1">
              Home
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-gray-500 font-light">
              <span className="hover:text-[#ff6b00] transition cursor-pointer">To Order</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">About us</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Events</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Menu</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider select-none mb-1">
              Events
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-gray-500 font-light">
              <span className="hover:text-[#ff6b00] transition cursor-pointer whitespace-nowrap">3 Pizza 1 Free Coffee</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer whitespace-nowrap">2 Pizza for 1 Price</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer whitespace-nowrap">Kitchen Tour</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider select-none mb-1">
              Menu
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-gray-500 font-light">
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Show All</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Seaproducts</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Vegan</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Meat</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider select-none mb-1">
              About Us
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-gray-500 font-light">
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Our History</span>
              <span className="hover:text-[#ff6b00] transition cursor-pointer">Why We?</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
