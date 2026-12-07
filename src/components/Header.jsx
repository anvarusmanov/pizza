import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { authStorage } from '../store/authStorage';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(() => authStorage.getUser());
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

  useEffect(() => {
    const syncUser = () => setUser(authStorage.getUser());
    window.addEventListener('pizza-auth-change', syncUser);
    return () => window.removeEventListener('pizza-auth-change', syncUser);
  }, []);

  return (
    <header className="bg-transparent w-full px-4 md:px-12 z-50 relative text-white pt-4">
      <div className="max-w-[1080px] w-full mx-auto py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-black text-[#ff6b00] tracking-tight no-underline select-none">
          pizzashop
        </Link>
        <div className="hidden lg:flex items-center justify-between flex-1 ml-10">
          <nav className="flex items-center gap-10 text-sm font-medium mx-auto">
            <NavLink to="/" className={({ isActive }) => isActive ? 'text-[#ff6b00] font-bold no-underline' : 'text-gray-300 no-underline hover:text-[#ff6b00] transition'}>Home</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? 'text-[#ff6b00] font-bold no-underline' : 'text-gray-300 no-underline hover:text-[#ff6b00] transition'}>Menu</NavLink>
            <NavLink to="/events" className={({ isActive }) => isActive ? 'text-[#ff6b00] font-bold no-underline' : 'text-gray-300 no-underline hover:text-[#ff6b00] transition'}>Events</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'text-[#ff6b00] font-bold no-underline' : 'text-gray-300 no-underline hover:text-[#ff6b00] transition'}>About us</NavLink>
          </nav>
          <div className="flex gap-4 items-center">
            <Link
              to="/profile"
              className="px-8 py-3 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white font-bold rounded-full shadow-lg shadow-[#ff6b00]/20 hover:opacity-90 transition cursor-pointer no-underline active:scale-95 text-sm"
            >
              {user ? user.name : 'Log in'}
            </Link>
            <Link
              to="/cart"
              className="relative w-10 h-10 bg-[#ff6b00] hover:bg-[#e05600] rounded-full flex items-center justify-center border-0 cursor-pointer shadow-md transition active:scale-95 text-white outline-none"
            >
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              {totalQuantity > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                  {totalQuantity}
                </span>
              )}
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4 lg:hidden">
          <Link to="/cart" className="relative w-10 h-10 bg-[#ff6b00] hover:bg-[#e05600] rounded-full flex items-center justify-center border-0 cursor-pointer shadow-md transition active:scale-95 text-white outline-none">
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black select-none shadow-sm shadow-black/20">
                {totalQuantity}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen(true)}
            className="flex hover:scale-110 transition cursor-pointer bg-transparent border-0 outline-none items-center justify-center p-1 active:scale-95 text-white"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#120703] p-6 flex flex-col justify-start w-full h-full animate-fade-in text-white">
          <div className="w-full flex justify-end mb-8">
            <button
              onClick={() => setMenuOpen(false)}
              className="text-3xl font-light border-0 bg-transparent text-white outline-none p-1 cursor-pointer hover:scale-110 transition"
            >
              ×
            </button>
          </div>

          <nav className="flex flex-col w-full text-center tracking-widest text-xl uppercase font-bold gap-6">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/10 text-white no-underline block hover:text-[#ff6b00]">Home</NavLink>
            <NavLink to="/menu" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/10 text-white no-underline block hover:text-[#ff6b00]">Menu</NavLink>
            <NavLink to="/events" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/10 text-white no-underline block hover:text-[#ff6b00]">Events</NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/10 text-white no-underline block hover:text-[#ff6b00]">About us</NavLink>

            <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="w-full mt-4 py-4 bg-gradient-to-r from-[#ff8c00] to-[#ff5c00] text-white font-bold rounded-full shadow-lg no-underline uppercase tracking-wider text-sm block"
            >
              {user ? `Профиль: ${user.name}` : 'Log in / Регистрация'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
