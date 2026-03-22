function Invoice({ items, total }) {
  return (
    <div id="invoice" style={{ padding: "20px", background: "white" }}>
      
      <h2 style={{ textAlign: "center" }}>🧾 Invoice</h2>

      <p>Date: {new Date().toLocaleString()}</p>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ textAlign: "right", marginTop: "20px" }}>
        Total: ₹{total}
      </h3>

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Thank you for your purchase!
      </p>
    </div>
  );
}

export default Invoice;