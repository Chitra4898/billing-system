import Bill from "../models/Bill.js";

export const createBill = async (req, res) => {
  const bill = await Bill.create(req.body);
  res.json(bill);
};

export const getBills = async (req, res) => {
  const bills = await Bill.find().sort({ date: -1 });
  res.json(bills);
};