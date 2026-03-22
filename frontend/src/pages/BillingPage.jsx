import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import BillTable from "../components/BillTable";
import Invoice from "../components/Invoice";

function BillingPage({
  products = [],
  addItem,
  items = [],
  updateQuantity,
  total = 0,
  saveBill,
}) {
  
  const printInvoice = () => {
    const content = document.getElementById("invoice").innerHTML;
    const win = window.open("", "", "width=800,height=600");
    
    win.document.write(`
      <html>
        <head>
          <title>Invoice</title>
        </head>
        <body>
          ${content}
        </body>
      </html>
    `);

    win.document.close();
    win.print();
  };

  return (
    <div>
      <Navbar />

      <div className="container">
        <div className="grid">

          {/* Products */}
          <div className="card">
            <h2>Products</h2>
            <ProductList products={products} addItem={addItem} />
          </div>

          {/* Bill */}
          <div className="card">
            <h2>Invoice</h2>

            <BillTable items={items} updateQuantity={updateQuantity} />

            <div className="total-box">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button className="btn" onClick={saveBill}>
              Save Bill
            </button>
          </div>

          {/* Hidden Invoice */}
            <div style={{ display: "none" }}>
                <Invoice items={items} total={total} />
             </div>

            <button className="btn" onClick={printInvoice}>
              🧾 Print Invoice
           </button>

        </div>
      </div>
    </div>
  );
}

export default BillingPage;