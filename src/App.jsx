import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layouts from "./Layouts/Layout";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";

const CartPage = lazy(() => import("./pages/CartPage"));
const MenuPage = lazy(() => import("./pages/MenuPage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#1a0b05] text-white flex items-center justify-center">
          Загрузка...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Layouts />}>
          <Route index element={<HomePage />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="profile" element={<ProfilePage/>}/>
        </Route>
      </Routes>
    </Suspense>
  );
}
