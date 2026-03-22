function BillTable({ items = [], updateQuantity }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th>Price</th>
        </tr>
      </thead>

      <tbody>
        {items.length === 0 ? (
          <tr>
            <td colSpan="3">No items added</td>
          </tr>
        ) : (
          items.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>

              <td>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(i, Number(e.target.value))
                  }
                />
              </td>

              <td>₹{item.price * item.quantity}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default BillTable;