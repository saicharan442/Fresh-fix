import React, { useState } from "react";

const milkTypes = [
  "Cow milk",
  "Buffalo milk",
  "Toned",
  "Skimmed",
  "Organic",
  "Flavored",
];

const packagingTypes = ["Pouch", "Bottle"];
const deliveryFrequencies = ["Daily", "Alternate Days", "Weekly", "Monthly"];
const timeSlots = ["Morning", "Evening"];
const paymentOptions = [
  "UPI",
  "Credit/Debit Card",
  "Wallet",
  "Cash on Delivery",
  "Recurring Payment",
];
const plans = [
  { name: "Pay Per Liter", rate: 60, desc: "₹60/liter" },
  { name: "Weekly Subscription", rate: 399, desc: "₹399/week (up to 7L)" },
  { name: "Monthly Subscription", rate: 1499, desc: "₹1,499/month (up to 30L)" },
];

export default function MilkDeliveryBooking() {
  const [selectedMilk, setSelectedMilk] = useState("");
  const [milkQty, setMilkQty] = useState(1);
  const [cart, setCart] = useState([]);

  const [form, setForm] = useState({
    packaging: "",
    deliveryFreq: "",
    startDate: "",
    timeSlot: "",
    plan: "",
    instructions: "",
    payment: "",
  });
  const [order, setOrder] = useState(null);

  const addToCart = () => {
    if (!selectedMilk || milkQty < 1) return;
    const existing = cart.find((c) => c.type === selectedMilk);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.type === selectedMilk ? { ...c, qty: c.qty + milkQty } : c
        )
      );
    } else {
      setCart([...cart, { type: selectedMilk, qty: milkQty }]);
    }
    setSelectedMilk("");
    setMilkQty(1);
  };

  const removeFromCart = (type) => {
    setCart(cart.filter((c) => c.type !== type));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderId = "MILK" + Math.floor(Math.random() * 1000000);
    setOrder({
      orderId,
      cart,
      ...form,
      status: "Active",
    });
  };

  return (
    <div className="milk-page">
      <h2 className="title">Milk Delivery Service Booking</h2>

      {!order ? (
        <form onSubmit={handleSubmit} className="milk-form">
          <div className="card">
            <h3>Select Milk & Quantity</h3>
            <select
              value={selectedMilk}
              onChange={(e) => setSelectedMilk(e.target.value)}
            >
              <option value="">Select Milk Type</option>
              {milkTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              value={milkQty}
              onChange={(e) => setMilkQty(Number(e.target.value))}
            />
            <button type="button" onClick={addToCart} className="btn add">
              Add to Cart
            </button>
          </div>

          {cart.length > 0 && (
            <div className="card">
              <h3>Your Cart</h3>
              <ul className="cart-list">
                {cart.map((item) => (
                  <li key={item.type}>
                    {item.type} - {item.qty} L
                    <button
                      type="button"
                      className="btn remove"
                      onClick={() => removeFromCart(item.type)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card">
            <h3>Quantity & Packaging</h3>
            <select
              name="packaging"
              required
              value={form.packaging}
              onChange={handleChange}
            >
              <option value="">Select Packaging</option>
              {packagingTypes.map((pack) => (
                <option key={pack} value={pack}>
                  {pack}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3>Delivery Frequency</h3>
            <select
              name="deliveryFreq"
              required
              value={form.deliveryFreq}
              onChange={handleChange}
            >
              <option value="">Select Frequency</option>
              {deliveryFrequencies.map((freq) => (
                <option key={freq} value={freq}>
                  {freq}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3>Date & Time</h3>
            <input
              name="startDate"
              type="date"
              required
              value={form.startDate}
              onChange={handleChange}
            />
            <select
              name="timeSlot"
              required
              value={form.timeSlot}
              onChange={handleChange}
            >
              <option value="">Select Slot</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3>Pricing & Plans</h3>
            <select
              name="plan"
              required
              value={form.plan}
              onChange={handleChange}
            >
              <option value="">Select Plan</option>
              {plans.map((plan) => (
                <option key={plan.name} value={plan.name}>
                  {plan.name} ({plan.desc})
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3>Special Instructions</h3>
            <textarea
              name="instructions"
              placeholder="Contactless delivery, leave at doorstep, etc."
              value={form.instructions}
              onChange={handleChange}
            />
          </div>

          <div className="card">
            <h3>Payment Options</h3>
            <select
              name="payment"
              required
              value={form.payment}
              onChange={handleChange}
            >
              <option value="">Select Payment</option>
              {paymentOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn submit">
            Confirm & Subscribe
          </button>
        </form>
      ) : (
        <div className="confirmation">
          <h3>Subscription Confirmed!</h3>
          <p>
            Order ID: <b>{order.orderId}</b>
          </p>
          <p>Status: {order.status}</p>
          <ul>
            {order.cart.map((item) => (
              <li key={item.type}>
                {item.type} - {item.qty} L
              </li>
            ))}
          </ul>
          <p>Plan: {order.plan}</p>
          <p>Delivery Frequency: {order.deliveryFreq}</p>
          <button onClick={() => setOrder(null)} className="btn back">
            New Order
          </button>
        </div>
      )}

      <style>{`
        .milk-page {
          background: #f9fafc7d;
          min-height: 100vh;
          padding: 30px;
          box-sizing: border-box;

          }
        .title {
          text-align: center;
          margin-bottom: 20px;
          color: #2c3e50;
        }
        .milk-form {
          max-width: 800px;
          margin: auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .card {
          background: #fff;
          border-radius: 12px;
          padding: 20px;
          box-sizing: border-box;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        select, input, textarea {
          margin-top: 10px;
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 15px;
          width: 100%;
        }
        textarea {
          resize: vertical;
          min-height: 60px;
        }
        .btn {
          margin-top: 10px;
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 15px;
          font-weight: bold;
        }
        .btn.add { background: #3498db; color: #fff; }
        .btn.remove { background: #e74c3c; color: #fff; margin-left: 10px; }
        .btn.submit { background: #27ae60; color: #fff; width: 100%; }
        .btn.back { background: #2980b9; color: #fff; }
        .cart-list {
          list-style: none;
          padding: 0;
        }
        .cart-list li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          padding: 6px 10px;
          background: #f4f6f8;
          border-radius: 6px;
        }
        .confirmation {
          background: #fff;
          border-radius: 12px;
          padding: 30px;
          max-width: 600px;
          margin: 40px auto;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
}
