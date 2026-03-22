import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; 

import productRoutes from "./routes/productRoutes.js";
import billRoutes from "./routes/billRoutes.js";

dotenv.config();
connectDB(); 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/bills", billRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});