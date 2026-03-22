import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="head">🧾 Billing App</div>

      <div>
        <Link to="/">Billing</Link>
        <Link to="/products">Products</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;