import { Link } from "react-router-dom";

export default function CartPage() {
  return (
    <div className="cart-container">
      <style>{`
        .cart-container {
          background: #f8fafc;
          min-height: 100vh;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .cart-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #1f2937;
        }
        .back-link {
          font-size: 0.95rem;
          color: #2563eb;
          text-decoration: none;
          font-weight: 500;
        }
        .cart-items {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          margin-bottom: 20px;
        }
        .cart-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #e5e7eb;
          padding: 15px 0;
        }
        .cart-item:last-child {
          border-bottom: none;
        }
        .item-info {
          display: flex;
          gap: 15px;
          align-items: center;
        }
        .item-img {
          width: 70px;
          height: 70px;
          border-radius: 12px;
          object-fit: cover;
          border: 1px solid #e5e7eb;
        }
        .item-details {
          display: flex;
          flex-direction: column;
        }
        .item-name {
          font-weight: 600;
          color: #111827;
        }
        .item-price {
          color: #4b5563;
          font-size: 0.9rem;
        }
        .quantity-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .quantity-btn {
          background: #e5e7eb;
          border: none;
          padding: 6px 12px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .quantity-btn:hover {
          background: #d1d5db;
        }
        .remove-btn {
          color: #dc2626;
          font-size: 0.85rem;
          cursor: pointer;
          font-weight: 500;
        }
        .cart-summary {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          margin-bottom: 20px;
        }
        .summary-line {
          display: flex;
          justify-content: space-between;
          margin: 10px 0;
          font-size: 0.95rem;
        }
        .summary-total {
          font-weight: 700;
          font-size: 1.2rem;
          color: #111827;
        }
        .coupon-section {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        .coupon-input {
          flex: 1;
          padding: 10px;
          border: 1px solid #d1d5db;
          border-radius: 10px;
        }
        .apply-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s ease;
        }
        .apply-btn:hover {
          background: #1e40af;
        }
        .checkout-section {
          display: flex;
          flex-direction: column;
          gap: 15px;
          align-items: center;
        }
        .checkout-btn {
          background: #16a34a;
          color: white;
          padding: 14px;
          width: 100%;
          text-align: center;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1rem;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .checkout-btn:hover {
          background: #15803d;
        }
        .continue-btn {
          text-decoration: none;
          font-size: 0.95rem;
          color: #2563eb;
          font-weight: 500;
        }
      `}</style>

      {/* Header */}
      <div className="cart-header">
        <h1 className="cart-title">My Cart</h1>
        <Link to="/shop" className="back-link">Continue Shopping</Link>
      </div>

      {/* Cart Items */}
      <div className="cart-items">
        <div className="cart-item">
          <div className="item-info">
            <img src="https://via.placeholder.com/70" alt="Product" className="item-img" />
            <div className="item-details">
              <span className="item-name">Product Name</span>
              <span className="item-price">₹500</span>
            </div>
          </div>
          <div className="quantity-control">
            <button className="quantity-btn">-</button>
            <span>1</span>
            <button className="quantity-btn">+</button>
          </div>
          <span className="item-price">₹500</span>
          <span className="remove-btn">Remove</span>
        </div>
      </div>

      {/* Cart Summary */}
      <div className="cart-summary">
        <div className="summary-line"><span>Subtotal</span><span>₹500</span></div>
        <div className="summary-line"><span>Tax</span><span>₹50</span></div>
        <div className="summary-line"><span>Delivery</span><span>Free</span></div>
        <div className="summary-line summary-total"><span>Total</span><span>₹550</span></div>
      </div>

      {/* Coupon Section */}
      <div className="coupon-section">
        <input type="text" placeholder="Enter Coupon" className="coupon-input" />
        <button className="apply-btn">Apply</button>
      </div>

      {/* Checkout */}
      <div className="checkout-section">
        <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
        <Link to="/shop" className="continue-btn">Continue Shopping</Link>
      </div>
    </div>
  );
}