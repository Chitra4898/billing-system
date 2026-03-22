import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import API from "../services/api";

function ProductsPage() {
  
  const [name, setName] = useState(""); 
  const [price, setPrice] = useState(""); 
  const [qty, setQty] = useState(""); 
  const navigate = useNavigate();
   const addProduct = async () => {
     await API.post("/products", {
       name, price: Number(price), quantity: Number(qty),
       });
       alert("Product Added");
       setName("");
       setPrice("");
       setQty(""); };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Product</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Qty"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <button className="btn" onClick={addProduct}>
          Add
        </button>

        <button className="btn" onClick={() => navigate("/")}>
          ⬅ Back
        </button>
      </div>
    </div>
  );
}

export default ProductsPage;