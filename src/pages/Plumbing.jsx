import React, { useState } from "react";

export default function Plumbing() {
  const [cart, setCart] = useState([]);
  const [step, setStep] = useState("catalog"); // catalog | checkout | confirm
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    date: "",
    time: "",
    payment: "Cash on Delivery",
  });

  // Plumbing Services List
  const items = [
    { id: 1, name: "Tap/Faucet Installation & Repair", rate: 250, unit: "service", available: true, category: "Bathroom" },
    { id: 2, name: "Shower Installation/Repair", rate: 400, unit: "service", available: true, category: "Bathroom" },
    { id: 3, name: "Wash Basin/Sink Repair", rate: 350, unit: "service", available: true, category: "Bathroom" },
    { id: 4, name: "Flush Tank Repair/Replacement", rate: 500, unit: "service", available: true, category: "Bathroom" },
    { id: 5, name: "Toilet Installation & Leakage Fixing", rate: 800, unit: "service", available: true, category: "Bathroom" },
    { id: 6, name: "Blocked Drain Unclogging", rate: 450, unit: "service", available: true, category: "Bathroom" },
    { id: 7, name: "Sink Installation/Repair", rate: 500, unit: "service", available: true, category: "Kitchen" },
    { id: 8, name: "Tap/Faucet Repair", rate: 200, unit: "service", available: true, category: "Kitchen" },
    { id: 9, name: "Dishwasher Inlet/Outlet Setup", rate: 700, unit: "service", available: true, category: "Kitchen" },
    { id: 10, name: "Water Purifier (RO) Installation/Connection", rate: 600, unit: "service", available: true, category: "Kitchen" },
    { id: 11, name: "Drain Cleaning", rate: 300, unit: "service", available: true, category: "Kitchen" },
  ];

  // Add/Remove Cart
  const addToCart = (item) => {
    if (!item.available) return;
    const exists = cart.find((c) => c.id === item.id);
    if (exists) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    const exists = cart.find((c) => c.id === id);
    if (!exists) return;
    if (exists.qty === 1) {
      setCart(cart.filter((c) => c.id !== id));
    } else {
      setCart(cart.map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c)));
    }
  };

  const total = cart.reduce((sum, item) => sum + item.rate * item.qty, 0);

  // Handle Form Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const styles = `
    .plumbing-container { font-family: Arial, sans-serif; padding: 20px; background: #f9fafb; min-height: 100vh; }
    .header { text-align: center; margin-bottom: 20px; }
    .options-list { display: flex; flex-direction: column; gap: 15px; }
    .option-card { background: #fff; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); padding: 15px; }
    .option-card select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; margin-bottom: 10px; }
    .actions { display: flex; align-items: center; gap: 10px; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; cursor: pointer; font-size: 14px; }
    .btn-add { background: #4caf50; color: white; }
    .btn-remove { background: #f44336; color: white; }
    .cart { margin-top: 30px; background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
    .checkout { margin-top: 20px; }
    .checkout button { padding: 12px 20px; background: #2196f3; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
    .form-section { margin-top: 20px; background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
    .form-section input, .form-section select { width: 100%; padding: 10px; margin-bottom: 12px; border-radius: 8px; border: 1px solid #ccc; }
    .form-section button { width: 100%; padding: 12px; background: #4caf50; color: #fff; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; }
    .confirmation { text-align: center; margin-top: 30px; background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
  `;

  return (
    <div className="plumbing-container">
      <style>{styles}</style>

      <div className="header">
        <h1>🚰 Plumbing Services</h1>
        <p>Book expert plumbers for your home & office needs</p>
      </div>

      {/* Step 1: Service Options */}
      {step === "catalog" && (
        <>
          <div className="options-list">
            <div className="option-card">
              <h3>Select a Service</h3>
              <select onChange={(e) => addToCart(items.find(i => i.id === Number(e.target.value)))}>
                <option value="">-- Choose a Service --</option>
                {items.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} - ₹{item.rate}/{item.unit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="cart">
            <h2>🛒 Your Cart</h2>
            {cart.length === 0 && <p>No services selected.</p>}
            {cart.map((item) => (
              <div key={item.id} className="actions">
                <span>{item.name} x {item.qty} → ₹{item.rate * item.qty}</span>
                <button className="btn btn-add" onClick={() => addToCart(item)}>+</button>
                <button className="btn btn-remove" onClick={() => removeFromCart(item.id)}>-</button>
              </div>
            ))}
            {cart.length > 0 && (
              <div className="checkout">
                <h3>Total: ₹{total}</h3>
                <button onClick={() => setStep("checkout")}>Proceed to Checkout</button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Step 2: Checkout Form */}
      {step === "checkout" && (
        <div className="form-section">
          <h2>Enter Your Details</h2>
          <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
          <input name="email" placeholder="Email (optional)" value={form.email} onChange={handleChange} />

          <input name="address" placeholder="House No / Apartment / Landmark" value={form.address} onChange={handleChange} required />
          <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
          <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} required />

          <input type="date" name="date" value={form.date} onChange={handleChange} required />
          <input type="time" name="time" value={form.time} onChange={handleChange} required />

          <select name="payment" value={form.payment} onChange={handleChange}>
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit/Debit Card</option>
          </select>

          <button onClick={() => setStep("confirm")}>Confirm Booking</button>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step === "confirm" && (
        <div className="confirmation">
          <h2>✅ Booking Confirmed!</h2>
          <p>Thank you, {form.name}. Your plumber will arrive on {form.date} at {form.time}.</p>
          <p>We’ll contact you at {form.phone}.</p>
          <h3>Total Amount: ₹{total}</h3>
        </div>
      )}
    </div>
  );
}