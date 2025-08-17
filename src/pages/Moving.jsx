import React, { useState } from "react";

const initialForm = {
  moveType: "",
  service: "",
  payment: "",
  specialItems: [],
  distance: "",
  volume: "",
};

const moveTypes = ["Home shifting", "Office shifting", "Local move", "Interstate"];
const serviceOptions = ["With packing", "Only transport", "Packing + Unpacking", "Insurance"];
const paymentMethods = ["UPI", "Credit/Debit Card", "Wallet", "Cash on Delivery", "Part-payment/Advance"];
const specialItemsList = ["Furniture", "Fridge", "TV", "Fragile/Glass", "Washing Machine"];

function calculateQuote(distance, volume, service) {
  if (!distance || !volume || !service) return "";
  let base = 15 * distance + 350 * volume;
  if (service === "Insurance") base += 2000;
  else if (service === "With packing") base += 1500;
  else if (service === "Packing + Unpacking") base += 1800;
  return `Estimated: ₹${base.toLocaleString()}`;
}

export default function MovingServiceBooking() {
  const [form, setForm] = useState(initialForm);
  const [cart, setCart] = useState([]);

  const handleAddToCart = (field, value) => {
    if (!value) return;
    setCart((prev) => [...prev, { field, value, qty: 1 }]);
  };

  const updateQty = (index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      updated[index].qty = Math.max(1, updated[index].qty + delta);
      return updated;
    });
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={{ background: "#f4f6fb", minHeight: "100vh", padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>🚚 Moving Service Booking</h2>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px", maxWidth: "1200px", margin: "auto" }}>

        {/* Options Section */}
        <div>
          <div className="card">
            <h3>Type of Move</h3>
            <select onChange={(e) => setForm({ ...form, moveType: e.target.value })}>
              <option value="">Select Type</option>
              {moveTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <button onClick={() => handleAddToCart("Move Type", form.moveType)}>Add</button>
          </div>

          <div className="card">
            <h3>Service Options</h3>
            <select onChange={(e) => setForm({ ...form, service: e.target.value })}>
              <option value="">Select Service</option>
              {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => handleAddToCart("Service", form.service)}>Add</button>
          </div>

          <div className="card">
            <h3>Special Items</h3>
            <select onChange={(e) => setForm({ ...form, specialItem: e.target.value })}>
              <option value="">Select Item</option>
              {specialItemsList.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <button onClick={() => handleAddToCart("Special Item", form.specialItem)}>Add</button>
          </div>

          <div className="card">
            <h3>Payment Options</h3>
            <select onChange={(e) => setForm({ ...form, payment: e.target.value })}>
              <option value="">Select Payment</option>
              {paymentMethods.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <button onClick={() => handleAddToCart("Payment", form.payment)}>Add</button>
          </div>

          <div className="card">
            <h3>Distance & Volume</h3>
            <input type="number" placeholder="Distance (km)" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} />
            <input type="number" placeholder="Volume (boxes/items)" value={form.volume} onChange={(e) => setForm({ ...form, volume: e.target.value })} />
            <p style={{ margin: "8px 0", fontWeight: "bold", color: "#1856f9" }}>{calculateQuote(form.distance, form.volume, form.service)}</p>
          </div>
        </div>

        {/* Cart Section */}
        <div className="card" style={{ position: "sticky", top: 20, height: "fit-content" }}>
          <h3>🛒 Cart</h3>
          {cart.length === 0 ? <p>No items added yet.</p> : (
            <ul>
              {cart.map((c, i) => (
                <li key={i} className="cart-item">
                  <span>{c.field}: {c.value}</span>
                  <div>
                    <button onClick={() => updateQty(i, -1)}>-</button>
                    <span>{c.qty}</span>
                    <button onClick={() => updateQty(i, 1)}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(i)} className="remove">✕</button>
                </li>
              ))}
            </ul>
          )}
          {cart.length > 0 && <button className="checkout">Proceed to Checkout</button>}
        </div>
      </div>

      <style>{`
        .card {
          background: #fff;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        .card h3 {
          margin-bottom: 10px;
          font-size: 18px;
          color: #333;
        }
        select, input {
          width: 100%;
          padding: 8px;
          margin: 5px 0;
          border: 1px solid #ccc;
          border-radius: 8px;
        }
        button {
          background: #1856f9;
          color: #fff;
          border: none;
          padding: 6px 12px;
          margin-top: 8px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
        }
        button:hover {
          background: #0f3cc9;
        }
        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 6px 0;
          border-bottom: 1px solid #eee;
        }
        .cart-item div {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .cart-item span {
          font-size: 14px;
        }
        .cart-item button {
          padding: 2px 8px;
          font-size: 14px;
        }
        .remove {
          background: #e74c3c;
        }
        .checkout {
          width: 100%;
          margin-top: 12px;
          padding: 10px;
          font-size: 16px;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
