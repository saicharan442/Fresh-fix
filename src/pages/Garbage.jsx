import React, { useState } from "react";

const wasteTypes = [
  "Household waste",
  "Bulk waste (furniture, mattresses)",
  "Electronic waste",
  "Recyclable",
  "Hazardous",
];

const pickupFrequencies = ["One-time", "Daily", "Weekly", "Monthly"];
const quantityOptions = ["Number of bags", "Weight estimate (kg)", "Bin size"];
const serviceOptions = ["Doorstep pickup", "Bulk pickup", "Recycling option"];
const paymentOptions = [
  "Free (Community Service)",
  "UPI",
  "Credit/Debit Card",
  "Wallet",
  "Subscription Billing",
];
const packages = [
  { name: "Community Free", price: 0 },
  { name: "Standard Weekly", price: 499 },
  { name: "Monthly Subscription", price: 1399 },
  { name: "Bulk Pickup", price: 799 },
];

function getEstimate(packageName) {
  const found = packages.find((p) => p.name === packageName);
  if (!found) return "";
  return found.price === 0 ? "Free" : `₹${found.price}`;
}

export default function WastePickupBooking() {
  const [cart, setCart] = useState([]);
  const [booking, setBooking] = useState(null);

  const addToCart = (item, type, extra = "") => {
    if (!item) return;
    setCart([...cart, { name: item, type, extra }]);
  };

  const handleSubmit = () => {
    if (cart.length === 0) return alert("Please add items to cart before booking!");
    const collector = ["Vikram W.", "Shilpa G.", "Arjun K.", "Manju P."][Math.floor(Math.random() * 4)];
    const bookingId = "WASTE" + Math.floor(Math.random() * 1000000);
    setBooking({
      bookingId,
      collector,
      status: "Scheduled",
      cart,
    });
  };

  return (
    <div className="booking-container">
      <h1 className="title">♻️ Waste Pickup Booking</h1>

      {/* Waste Type */}
      <div className="card">
        <h3>Type of Waste</h3>
        <div className="options-grid">
          {wasteTypes.map((w) => (
            <button key={w} onClick={() => addToCart(w, "Waste Type")} className="option-btn">{w}</button>
          ))}
        </div>
      </div>

      {/* Pickup Frequency */}
      <div className="card">
        <h3>Pickup Frequency</h3>
        <div className="options-grid">
          {pickupFrequencies.map((f) => (
            <button key={f} onClick={() => addToCart(f, "Frequency")} className="option-btn">{f}</button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="card">
        <h3>Quantity / Size</h3>
        <div className="options-grid">
          {quantityOptions.map((q) => (
            <button key={q} onClick={() => addToCart(q, "Quantity")} className="option-btn">{q}</button>
          ))}
        </div>
      </div>

      {/* Service Options */}
      <div className="card">
        <h3>Service Options</h3>
        <div className="options-grid">
          {serviceOptions.map((s) => (
            <button key={s} onClick={() => addToCart(s, "Service Option")} className="option-btn">{s}</button>
          ))}
        </div>
      </div>

      {/* Packages */}
      <div className="card">
        <h3>Pricing & Packages</h3>
        <div className="options-grid">
          {packages.map((p) => (
            <button key={p.name} onClick={() => addToCart(p.name, "Package", getEstimate(p.name))} className="option-btn">
              {p.name} ({p.price === 0 ? "Free" : `₹${p.price}`})
            </button>
          ))}
        </div>
      </div>

      {/* Payment Options */}
      <div className="card">
        <h3>Payment Options</h3>
        <div className="options-grid">
          {paymentOptions.map((p) => (
            <button key={p} onClick={() => addToCart(p, "Payment Option")} className="option-btn">{p}</button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="cart">
        <h3>🛒 Cart</h3>
        {cart.length === 0 ? <p>No items added yet.</p> : (
          <ul>
            {cart.map((item, idx) => (
              <li key={idx}>{item.type}: {item.name} {item.extra && `- ${item.extra}`}</li>
            ))}
          </ul>
        )}
        <button onClick={handleSubmit} className="confirm-btn">Confirm & Book Pickup</button>
      </div>

      {/* Booking Confirmation */}
      {booking && (
        <div className="confirmation">
          <h3>Pickup Booked!</h3>
          <p>Booking ID: <b>{booking.bookingId}</b></p>
          <p>Assigned Collector: <b>{booking.collector}</b></p>
          <p>Status: <b>{booking.status}</b></p>
        </div>
      )}

      <style>{`
        .booking-container { background: #f9fafb; padding: 20px; min-height: 100vh; font-family: Arial; }
        .title { text-align: center; margin-bottom: 20px; color: #2d3748; }
        .card { background: white; padding: 20px; border-radius: 12px; margin-bottom: 20px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
        .options-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-top: 10px; }
        .option-btn { background: #051b31; border: none; padding: 12px; border-radius: 8px; cursor: pointer; font-weight: bold; transition: 0.3s; }
        .option-btn:hover { background: #4caf50; color: white; }
        .cart { background: white; padding: 20px; border-radius: 12px; margin-top: 20px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
        .cart ul { list-style: none; padding: 0; }
        .cart li { padding: 8px 0; border-bottom: 1px solid #eee; }
        .confirm-btn { margin-top: 15px; background: #378a34; color: white; padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }
        .confirm-btn:hover { background: #2f6d2a; }
        .confirmation { margin-top: 20px; padding: 20px; background: #e6fffa; border: 1px solid #38b2ac; border-radius: 12px; }
      `}</style>
    </div>
  );
}
