import React, { useState } from "react";

const paintBrands = ["Asian Paints", "Berger", "Dulux"];
const paintFinishes = ["Matte", "Glossy"];
const paintColors = ["White", "Blue", "Green", "Yellow", "Grey", "Custom"];
const serviceTypes = [
  "Full Home Painting",
  "Single Room",
  "Interior",
  "Exterior",
  "Touch-up",
  "Waterproofing",
  "Texture Design",
];
const packageOptions = [
  { name: "Standard", multiplier: 25 },
  { name: "Premium", multiplier: 40 },
  { name: "Luxury", multiplier: 55 },
];

function estimateCost(area, packageMultiplier) {
  if (!area || isNaN(area) || !packageMultiplier) return "";
  return `₹${area * packageMultiplier}`;
}

const HomePaintingBooking = () => {
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState({
    service: "",
    brand: "",
    finish: "",
    color: "",
    package: "",
    area: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelected({ ...selected, [name]: value });
  };

  const addToCart = () => {
    if (!selected.service || !selected.brand || !selected.finish || !selected.color || !selected.package || !selected.area) {
      alert("Please select all options and enter area before adding to cart");
      return;
    }
    const pkg = packageOptions.find((p) => p.name === selected.package);
    const cost = estimateCost(selected.area, pkg.multiplier);
    const item = { ...selected, cost };
    setCart([...cart, item]);
  };

  return (
    <div className="booking-container">
      <style>{`
        .booking-container {
          background: #f9faff;
          min-height: 100vh;
          padding: 40px;
          font-family: Arial, sans-serif;
        }
        .card {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          padding: 20px;
          margin-bottom: 20px;
        }
        .card h3 {
          font-size: 18px;
          margin-bottom: 12px;
          color: #333;
        }
        select, input, textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          color: #333;
          border-radius: 8px;
          margin-bottom: 10px;
          background: #fff;
        }
        button {
          background: linear-gradient(90deg,#40c9ff,#e81cff);
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }
        button:hover {
          opacity: 0.9;
        }
        .cart {
          margin-top: 30px;
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        .cart h3 {
          margin-bottom: 15px;
        }
        .cart-item {
          border-bottom: 1px solid #eee;
          padding: 10px 0;
        }
        .cart-item:last-child {
          border: none;
        }
      `}</style>

      <div className="card">
        <h3>Service Selection</h3>
        <select name="service" value={selected.service} onChange={handleChange}>
          <option value="">Select Service</option>
          {serviceTypes.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="card">
        <h3>Paint Preferences</h3>
        <select name="brand" value={selected.brand} onChange={handleChange}>
          <option value="">Select Brand</option>
          {paintBrands.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>

        <select name="finish" value={selected.finish} onChange={handleChange}>
          <option value="">Select Finish</option>
          {paintFinishes.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>

        <select name="color" value={selected.color} onChange={handleChange}>
          <option value="">Select Color</option>
          {paintColors.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="card">
        <h3>Property Details</h3>
        <input name="area" type="number" placeholder="Area (sq.ft)" value={selected.area} onChange={handleChange} />
        <select name="package" value={selected.package} onChange={handleChange}>
          <option value="">Choose Package</option>
          {packageOptions.map((p) => (
            <option key={p.name} value={p.name}>{p.name} ({`₹${p.multiplier}/sq.ft`})</option>
          ))}
        </select>
      </div>

      <div className="card">
        <button onClick={addToCart}>Add to Cart</button>
      </div>

      {cart.length > 0 && (
        <div className="cart">
          <h3>Cart</h3>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <p><b>Service:</b> {item.service}</p>
              <p><b>Brand:</b> {item.brand}, <b>Finish:</b> {item.finish}, <b>Color:</b> {item.color}</p>
              <p><b>Area:</b> {item.area} sq.ft, <b>Package:</b> {item.package}</p>
              <p><b>Cost:</b> {item.cost}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePaintingBooking;
