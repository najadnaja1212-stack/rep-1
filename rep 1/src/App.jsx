import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Header from "./components/Header";
import Cart from "./components/Cart";

import Home from "./page/Home.jsx";
import Category from "./page/Category.jsx";
import CartPage from "./page/CartPage.jsx";

import "./styles/styles.css";

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <Header setCartOpen={setCartOpen} />
      <Cart cartOpen={cartOpen} setCartOpen={setCartOpen} />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/category/:categoryName"
          element={<Category />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;