import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Layouts() {
  return (
    <div className="relative min-h-screen bg-[#1a0b05] text-white flex flex-col justify-between">
      <Header />

      <main className="flex-1 w-full">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
