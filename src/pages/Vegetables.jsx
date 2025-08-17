import { useState } from "react";

export default function EssentialsBooking() {
  const fruits = [
    "Apple",
    "Banana",
    "Mango",
    "Orange",
    "Pineapple",
    "Grapes",
    "Papaya",
    "Strawberry",
    "Guava",
    "Watermelon",
  ];

  const vegetables = [
    "Tomato",
    "Potato",
    "Onion",
    "Carrot",
    "Cabbage",
    "Cauliflower",
    "Brinjal",
    "Spinach",
    "Beans",
    "Peas",
  ];

  const [cart, setCart] = useState([]);
  const [selectedFruit, setSelectedFruit] = useState("");
  const [selectedVeg, setSelectedVeg] = useState("");
  const [fruitQty, setFruitQty] = useState(1);
  const [vegQty, setVegQty] = useState(1);

  const addToCart = (item, type, qty) => {
    if (!item) return;
    const newItem = { name: item, type, quantity: qty };
    setCart([...cart, newItem]);
  };

  return (
    <div className="essentials-container">
      <h1 className="essentials-title">🛒 Essentials Booking</h1>

      {/* Fruit Selection */}
      <div className="card">
        <h2 className="card-title">🍎 Select Fruits</h2>
        <select
          value={selectedFruit}
          onChange={(e) => setSelectedFruit(e.target.value)}
          className="dropdown"
        >
          <option value="">-- Select a Fruit --</option>
          {fruits.map((fruit, index) => (
            <option key={index} value={fruit}>
              {fruit}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={fruitQty}
          min="1"
          onChange={(e) => setFruitQty(Number(e.target.value))}
          className="qty-input"
        />
        <button
          onClick={() => {
            addToCart(selectedFruit, "Fruit", fruitQty);
            setSelectedFruit("");
            setFruitQty(1);
          }}
          className="add-btn"
        >
          Add
        </button>
      </div>

      {/* Vegetable Selection */}
      <div className="card">
        <h2 className="card-title">🥦 Select Vegetables</h2>
        <select
          value={selectedVeg}
          onChange={(e) => setSelectedVeg(e.target.value)}
          className="dropdown"
        >
          <option value="">-- Select a Vegetable --</option>
          {vegetables.map((veg, index) => (
            <option key={index} value={veg}>
              {veg}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={vegQty}
          min="1"
          onChange={(e) => setVegQty(Number(e.target.value))}
          className="qty-input"
        />
        <button
          onClick={() => {
            addToCart(selectedVeg, "Vegetable", vegQty);
            setSelectedVeg("");
            setVegQty(1);
          }}
          className="add-btn"
        >
          Add
        </button>
      </div>

      {/* Cart Section */}
      <div className="card">
        <h2 className="card-title">🛒 Cart</h2>
        {cart.length === 0 ? (
          <p className="empty-cart">No items in cart</p>
        ) : (
          <ul className="cart-list">
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                {item.name} ({item.type}) - Qty: {item.quantity}
              </li>
            ))}
          </ul>
        )}
      </div>

      <style>{`
      *{
        box-sizing: border-box;
        color:black;
      }
        .essentials-container {
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f3f4f6;
          min-height: 100vh;
        }

        .essentials-title {
          text-align: center;
          margin-bottom: 20px;
          color: #1f2937;
          font-size: 28px;
        }

        .card {
          margin-bottom: 20px;
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transition: transform 0.2s ease;
        }

        .card:hover {
          transform: translateY(-2px);
        }

        .card-title {
          margin-bottom: 15px;
          font-size: 20px;
          color: #374151;
        }

        .dropdown {
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #d1d5db;
          width: 60%;
          font-size: 14px;
          background: #f9fafb;
        }

        .qty-input {
          margin-left: 10px;
          padding: 8px;
          width: 80px;
          background: #f9fafb;
          border-radius: 8px;
          border: 1px solid #d1d5db;
          font-size: 14px;
          text-align: center;
        }

        .add-btn {
          margin-left: 10px;
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          background: #3b82f6;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .add-btn:hover {
          background: #2563eb;
        }

        .cart-list {
          list-style: none;
          padding: 0;
        }

        .cart-item {
          margin-bottom: 10px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 6px;
          font-size: 15px;
        }

        .empty-cart {
          color: #6b7280;
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
