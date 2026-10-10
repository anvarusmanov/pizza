import { Routes, Route } from "react-router-dom";
import Layouts from "./Layouts/Layout";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";

export default function App() {
  return (
    <Routes>

      <Route path="/" element={<Layouts />}>

        <Route index element={<HomePage />} />

        <Route path="cart" element={<CartPage />} />

      </Route>

    </Routes>
  );
}
