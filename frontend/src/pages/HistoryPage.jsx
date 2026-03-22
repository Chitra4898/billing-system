import { useEffect, useState } from "react"; 
import { useNavigate } from "react-router-dom"; 
import API from "../services/api";

function HistoryPage() {

  const [bills, setBills] = useState([]);
  const navigate = useNavigate(); useEffect(() => { fetchBills(); }, []);
  const fetchBills = async () => { 
    const res = await API.get("/bills"); 
    setBills(res.data); };

  return (
    <div className="container">
      <div className="card">
        <h2>Bill History</h2>

        {bills.length === 0 ? (
          <p>No bills found</p>
        ) : (
          bills.map((bill) => (
            <div key={bill._id}>
              <p>Total: ₹{bill.total}</p>
              <p>Date: {new Date(bill.date).toLocaleString()}</p>
              <hr />
            </div>
          ))
        )}

        <button className="btn" onClick={() => navigate("/")}>
          ⬅ Back
        </button>
      </div>
    </div>
  );
}

export default HistoryPage;