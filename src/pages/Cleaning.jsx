import { Link } from "react-router-dom";

export default function Cleaning() {
  return (
    <div className="page">
      <style>{`
        :root {
          --bg: #0b1220;
          --card: #111a2b;
          --muted: #c3cee3;
          --text: #e8eeff;
          --primary: #5b8cff;
          --primary-600: #3f6ff0;
          --accent: #22d3ee;
          --success: #22c55e;
          --danger: #ef4444;
          --ring: rgba(91, 140, 255, 0.45);
          --border: #203048;
        }

        * { box-sizing: border-box; }
        body, .page { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; background: radial-gradient(1200px 800px at 100% 0, #0f172a 0%, #0b1220 40%, #0b1220 100%); color: var(--text); }

        .shell { max-width: 1200px; margin: 32px auto; padding: 0 16px; }

        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }

        .card { background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border: 1px solid var(--border); border-radius: 18px; padding: 22px; box-shadow: 0 12px 34px rgba(0,0,0,0.35); display: flex; flex-direction: column; gap: 12px; }

        .card h2 { font-size: 1.1rem; margin: 0 0 6px; letter-spacing: 0.3px; }

        input,select,  textarea { width: 100%; padding: 12px; margin:5px;border-radius: 12px; border: 1px solid var(--border); background: #0e1526; color: var(--text); outline: none; transition: border-color .2s ease, box-shadow .2s ease; }
                #demon{width:15px; padding: 12px; margin:5px;border-radius: 12px; border: 1px solid var(--border); background: #0e1526; color: var(--text); outline: none; transition: border-color .2s ease, box-shadow .2s ease; }

        input:focus, select:focus, textarea:focus { border-color: var(--primary); box-shadow: 0 0 0 4px var(--ring); }

        ul { list-style: none; padding: 0; margin: 0; }
        ul li { margin-bottom: 6px; color: var(--muted); }

        textarea { resize: vertical; min-height: 80px; }

        .confirm { display: flex; justify-content: center; align-items: center; }
        .btn-confirm { background: linear-gradient(180deg, var(--primary), var(--primary-600)); border: none; color: white; font-weight: 600; padding: 14px 24px; border-radius: 14px; cursor: pointer; box-shadow: 0 8px 20px var(--ring); transition: transform .15s ease; font-size: 1.1rem; text-decoration: none; }
        .btn-confirm:hover { transform: translateY(-2px); }

        .radio-group label { display: flex; align-items: center; gap: 8px; color: var(--muted); }

      `}</style>

      <div className="shell">
        <div className="grid">
          {/* Customer Details */}
          <div className="card">
            <h2>Customer Details</h2>
            <form className="space-y-3">
              <input type="text" placeholder="Name" />
              <input type="tel" placeholder="Phone" />
              <input type="email" placeholder="Email" />
              <input type="text" placeholder="Address" />
            </form>
          </div>

          {/* Service Selection */}
          <div className="card">
            <h2>Service Selection</h2>
            <select>
              <option>Select Service</option>
              <option>Full Home Cleaning</option>
              <option>Bathroom/Toilet Cleaning</option>
              <option>Kitchen Deep Cleaning</option>
              <option>Sofa & Carpet Shampooing</option>
              <option>Water Tank Cleaning</option>
              <option>Window/Glass Cleaning</option>
            </select>
          </div>

          {/* Date & Time */}
          <div className="card">
            <h2>Date & Time</h2>
            <div style={{ display: "flex", gap: "14px" }}>
              <input type="date" />
              <input type="time" />
            </div>
          </div>

          {/* Pricing & Packages */}
          <div className="card">
            <h2>Pricing & Packages</h2>
            <ul>
              <li>Base Price: ₹1000</li>
              <li>Discount: 10% off</li>
              <li>Add-ons: Sofa Cleaning (+₹500)</li>
            </ul>
            <p style={{ marginTop: 10, fontWeight: 600 }}>Total: ₹1350</p>
          </div>

          {/* Special Instructions */}
          <div className="card">
            <h2>Special Instructions</h2>
            <textarea placeholder="Any notes for cleaners (pets, preferences, etc.)" />
          </div>

          {/* Payment Options */}
          <div className="card">
            <h2>Payment Options</h2>
            <div
              className="radio-group"
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <label>
                <input id="demon" type="radio" name="payment" /> Online Payment (UPI,
                Cards, Wallets)
              </label>
              <label>
                <input id="demon" type="radio" name="payment" /> Cash on Delivery
              </label>
            </div>
          </div>

          {/* Confirmation & Tracking */}
          <div className="card">
            <h2>Confirmation & Tracking</h2>
            <p className="subtle">
              Your booking ID will be generated after confirmation.
            </p>
            <p className="subtle">
              Track booking status, reschedule, or cancel anytime.
            </p>
          </div>

          {/* Confirm Button */}
          <div className="confirm">
            <Link to="/confirm" className="btn-confirm">
              Confirm Booking
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
