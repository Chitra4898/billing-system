import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "./services/api";

import BillingPage from "./pages/BillingPage";
import ProductsPage from "./pages/ProductsPage";
import HistoryPage from "./pages/HistoryPage";

function App() {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);

  // ✅ Fetch products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Add item
  const addItem = (product) => {
    setItems((prevItems) => {
      const existing = prevItems.find((i) => i._id === product._id);

      if (existing) {
        return prevItems.map((i) =>
          i._id === product._id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // ✅ Update qty
  const updateQuantity = (index, qty) => {
    setItems((prevItems) => {
      const updated = [...prevItems];
      updated[index].quantity = qty;
      return updated;
    });
  };

  // ✅ Total auto calc
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Save bill
  const saveBill = async () => {
    try {
      await API.post("/bills", {
        items,
        total,
      });

      alert("Bill saved!");
      setItems([]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <BillingPage
              products={products}
              addItem={addItem}
              items={items}
              updateQuantity={updateQuantity}
              total={total}
              saveBill={saveBill}
            />
          }
        />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;