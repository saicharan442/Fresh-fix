import React, { useState } from "react";

export default function Electrical() {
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

  // All Services
  const items = [
    { id: 1, name: "Fan Installation/Repair", rate: 500, unit: "service", available: true, category: "Repairs" },
    { id: 2, name: "Switchboard/Socket Repair", rate: 300, unit: "service", available: true, category: "Repairs" },
    { id: 3, name: "Wiring Issues", rate: 600, unit: "service", available: true, category: "Repairs" },
    { id: 4, name: "Short Circuit Fixing", rate: 700, unit: "service", available: true, category: "Repairs" },
    { id: 5, name: "Geyser Installation", rate: 800, unit: "service", available: true, category: "Appliances" },
    { id: 6, name: "AC Installation/Wiring", rate: 1500, unit: "service", available: true, category: "Appliances" },
    { id: 7, name: "Washing Machine Setup", rate: 600, unit: "service", available: true, category: "Appliances" },
    { id: 8, name: "Refrigerator Wiring Check", rate: 400, unit: "service", available: true, category: "Appliances" },
    { id: 9, name: "Tube Light/Bulb/Chandelier Installation", rate: 250, unit: "service", available: true, category: "Lighting" },
    { id: 10, name: "LED Panel Lights Setup", rate: 350, unit: "service", available: true, category: "Lighting" },
    { id: 11, name: "Outdoor Lighting Setup", rate: 500, unit: "service", available: true, category: "Lighting" },
    { id: 12, name: "New House/Room Wiring", rate: 3000, unit: "service", available: true, category: "Wiring" },
    { id: 13, name: "Inverter Setup", rate: 1000, unit: "service", available: true, category: "Wiring" },
    { id: 14, name: "Fuse Replacement", rate: 200, unit: "service", available: true, category: "Wiring" },
    { id: 15, name: "Circuit Breaker/MCB Installation", rate: 500, unit: "service", available: true, category: "Wiring" },
    { id: 16, name: "Earthing Setup", rate: 1200, unit: "service", available: true, category: "Safety" },
    { id: 17, name: "Load Calculation", rate: 800, unit: "service", available: true, category: "Safety" },
    { id: 18, name: "Regular Maintenance Check", rate: 1000, unit: "service", available: true, category: "Safety" },
  ];

  // Add/Remove Cart
  const addToCart = (id) => {
    const item = items.find((it) => it.id === parseInt(id));
    if (!item) return;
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
  .electrical-container { 
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
    padding: 30px; 
    background: #f9fafb; 
    min-height: 100vh; 
  }

  .header { text-align: center; margin-bottom: 30px; }
  .header h1 { font-size: 2rem; font-weight: bold; color: #1f2937; }
  .header p { color: #6b7280; font-size: 1rem; margin-top: 5px; }

  .option-card { 
    background: #fff; 
    border-radius: 15px; 
    padding: 20px; 
    margin: 20px auto; 
    max-width: 500px; 
    box-shadow: 0 4px 8px rgba(0,0,0,0.08); 
  }
  .option-card select { 
    width: 100%; 
    padding: 12px; 
    font-size: 1rem; 
    border-radius: 10px; 
    border: 1px solid #d1d5db; 
    margin-bottom: 15px; 
  }
  .option-card button { 
    width: 100%; 
    padding: 12px; 
    border-radius: 10px; 
    border: none; 
    font-size: 1rem; 
    font-weight: 600; 
    cursor: pointer; 
    background: #2563eb; 
    color: #fff; 
    transition: 0.3s; 
  }
  .option-card button:hover { background: #1d4ed8; }

  .cart { 
    margin-top: 30px; 
    background: #fff; 
    border-radius: 15px; 
    padding: 20px; 
    box-shadow: 0 4px 8px rgba(0,0,0,0.05); 
  }
  .cart h2 { font-size: 1.5rem; margin-bottom: 15px; color: #111827; }
  .cart-item { 
    display: flex; 
    justify-content: space-between; 
    padding: 8px 0; 
    border-bottom: 1px solid #eee; 
    color: #374151; 
  }
  .cart-item:last-child { border-bottom: none; }

  .btn-remove { 
    background: #ef4444; 
    border: none; 
    color: #fff; 
    border-radius: 6px; 
    padding: 5px 10px; 
    cursor: pointer; 
  }
  .btn-remove:hover { background: #dc2626; }

  .checkout { text-align: right; margin-top: 20px; }
  .checkout button { 
    padding: 12px 20px; 
    background: #10b981; 
    border: none; 
    color: #fff; 
    border-radius: 10px; 
    font-weight: 600; 
    cursor: pointer; 
  }
  .checkout button:hover { background: #059669; }
  `;

  return (
    <div className="electrical-container">
      <style>{styles}</style>

      <div className="header">
        <h1>🔌 Electrical Services</h1>
        <p>Book trusted electricians at your doorstep</p>
      </div>

      {/* Step 1: Service Selector */}
      {step === "catalog" && (
        <>
          <div className="option-card">
            <h3>Select a Service</h3>
            <select id="serviceSelect">
              <option value="">-- Choose Service --</option>
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} - ₹{item.rate}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                const selected = document.getElementById("serviceSelect").value;
                if (selected) addToCart(selected);
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="cart">
            <h2>🛒 Your Cart</h2>
            {cart.length === 0 && <p>No services selected.</p>}
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <span>
                  {item.name} x {item.qty}
                </span>
                <span>
                  ₹{item.rate * item.qty} &nbsp;
                  <button className="btn-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                </span>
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

      {/* Step 2 and Step 3 remain same as your previous code */}
    </div>
  );
}
