import React, { useState } from "react";

const serviceCategories = [
  "Carpentry",
  "Plumbing",
  "Electrical",
  "Appliance Repair",
  "Handyman",
  "Other"
];

const serviceOptions = [
  "Emergency/Urgent",
  "Scheduled",
  "Regular Maintenance"
];

const paymentOptions = [
  "UPI",
  "Credit/Debit Card",
  "Wallet",
  "Cash on Delivery"
];

const packages = [
  { name: "Hourly Rate", desc: "₹399/hr" },
  { name: "Per Visit", desc: "₹699/visit" },
  { name: "AMC Maintenance", desc: "₹2499/year" }
];

export default function HomeServiceBooking() {
  const [cart, setCart] = useState([]);

  const addToCart = (item, type) => {
    const exists = cart.find(
      (c) => c.name === (item.name || item) && c.type === type
    );
    if (exists) {
      setCart(
        cart.map((c) =>
          c.name === (item.name || item) && c.type === type
            ? { ...c, quantity: c.quantity + 1 }
            : c
        )
      );
    } else {
      setCart([...cart, { name: item.name || item, type, quantity: 1 }]);
    }
  };

  const updateQuantity = (index, qty) => {
    if (qty <= 0) return;
    setCart(
      cart.map((c, i) => (i === index ? { ...c, quantity: qty } : c))
    );
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="booking-container">
      <h1 className="title">⚒️ Home Service Booking</h1>

      {/* Service Categories */}
      <div className="section">
        <h2>Service Categories</h2>
        <div className="card-grid">
          {serviceCategories.map((c) => (
            <div key={c} className="option-card" onClick={() => addToCart(c, "Category")}>
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* Service Options */}
      <div className="section">
        <h2>Service Options</h2>
        <div className="card-grid">
          {serviceOptions.map((s) => (
            <div key={s} className="option-card" onClick={() => addToCart(s, "Option")}>
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Packages */}
      <div className="section">
        <h2>Pricing & Packages</h2>
        <div className="card-grid">
          {packages.map((p) => (
            <div
              key={p.name}
              className="option-card"
              onClick={() => addToCart(p, "Package")}
            >
              <b>{p.name}</b>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Payment */}
      <div className="section">
        <h2>Payment Options</h2>
        <div className="card-grid">
          {paymentOptions.map((p) => (
            <div key={p} className="option-card" onClick={() => addToCart(p, "Payment")}>
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="cart">
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <span>
                  {item.name} ({item.type})
                </span>
                <input
                  type="number"
                  value={item.quantity}
                  min="1"
                  onChange={(e) => updateQuantity(index, Number(e.target.value))}
                />
                <button onClick={() => removeItem(index)}>❌</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style>{`
        .booking-container {
          background: #f9fafb;
          min-height: 100vh;
          padding: 30px;
          font-family: Arial, sans-serif;
        }

        .title {
          text-align: center;
          margin-bottom: 25px;
          color: #333;
        }

        .section {
          background: #fff;
          margin-bottom: 25px;
          padding: 20px;
          border-radius: 14px;
          box-shadow: 0 3px 8px rgba(0,0,0,0.1);
        }

        .section h2 {
          margin-bottom: 15px;
          color: #222;
        }

        .card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 15px;
        }

        .option-card {
          background: #fdfdfd;
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 18px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
        }

        .option-card:hover {
          background: #468cd5;
          color: #fff;
          transform: scale(1.05);
        }

        .cart {
          background: #fff;
          padding: 20px;
          border-radius: 14px;
          box-shadow: 0 3px 8px rgba(0,0,0,0.1);
        }

        .cart h2 {
          margin-bottom: 15px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 8px;
          border-bottom: 1px solid #eee;
        }

        .cart-item input {
          width: 60px;
          padding: 5px;
          margin: 0 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }

        .cart-item button {
          background: #e74c3c;
          border: none;
          color: #fff;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
        }

        .cart-item button:hover {
          background: #c0392b;
        }
      `}</style>
    </div>
  );
}