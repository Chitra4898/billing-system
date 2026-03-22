function ProductList({ products = [], addItem }) {
  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        products.map((p) => (
          <div
            key={p._id}
            className="product-tile"
            onClick={() => addItem(p)}
          >
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductList;