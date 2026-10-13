import { Routes, Route } from "react-router-dom";
import Layouts from "./Layouts/Layout";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import MenuPage from "./pages/MenuPage";
import EventsPage from "./pages/EventsPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <Routes>

      <Route path="/" element={<Layouts />}>

        <Route index element={<HomePage />} />

        <Route path="menu" element={<MenuPage />} />

        <Route path="events" element={<EventsPage />} />

        <Route path="about" element={<AboutPage />} />

        <Route path="cart" element={<CartPage />} />

      </Route>

    </Routes>
  );
}
