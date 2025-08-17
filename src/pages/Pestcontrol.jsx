import React, { useState } from "react";

const PestControlBooking = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    pestProblem: "",
    propertyType: "",
    propertySize: "",
    serviceType: "",
    date: "",
    time: "",
    package: "",
    instructions: "",
    payment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingId = "BOOK" + Math.floor(Math.random() * 100000);
    alert(`Booking Confirmed! Your Booking ID: ${bookingId}`);
  };

  return (
    <div className="booking-container">
      <div className="booking-grid">
        {/* Customer Details */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title green">Customer Details</h3>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <textarea name="address" placeholder="Full Address" value={formData.address} onChange={handleChange} required />
          <input type="text" name="landmark" placeholder="Landmark" value={formData.landmark} onChange={handleChange} />
        </div>

        {/* Pest Problem */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title gold">Type of Pest Problem</h3>
          <select name="pestProblem" value={formData.pestProblem} onChange={handleChange} required>
            <option value="">Select</option>
            <option value="cockroaches">Cockroaches</option>
            <option value="termites">Termites</option>
            <option value="rodents">Rodents</option>
            <option value="bedbugs">Bed Bugs</option>
            <option value="ants">Ants</option>
            <option value="mosquitoes">Mosquitoes</option>
          </select>
        </div>

        {/* Property Details */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title dark-green">Property Details</h3>
          <select name="propertyType" value={formData.propertyType} onChange={handleChange} required>
            <option value="">Select Type</option>
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
            <option value="office">Office</option>
          </select>
          <input type="text" name="propertySize" placeholder="Sq. Ft. / Rooms" value={formData.propertySize} onChange={handleChange} />
        </div>

        {/* Service Type */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title greenish">Service Type</h3>
          <select name="serviceType" value={formData.serviceType} onChange={handleChange} required>
            <option value="">Select</option>
            <option value="oneTime">One-time Treatment</option>
            <option value="annual">Annual Maintenance</option>
            <option value="eco">Eco-friendly</option>
            <option value="chemical">Chemical</option>
          </select>
        </div>

        {/* Schedule */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title forest">Booking Schedule</h3>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
        </div>

        {/* Packages */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title teal">Pricing & Packages</h3>
          <select name="package" value={formData.package} onChange={handleChange} required>
            <option value="">Select Package</option>
            <option value="basic">Basic - ₹999</option>
            <option value="premium">Premium - ₹1999</option>
            <option value="amc">AMC (Annual Maintenance) - ₹4999</option>
          </select>
        </div>

        {/* Instructions */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title gold">Special Instructions</h3>
          <textarea name="instructions" placeholder="Pets, allergies, areas to focus..." value={formData.instructions} onChange={handleChange} />
        </div>

        {/* Payment */}
        <div className="card">
          <span className="accent-bar"></span>
          <h3 className="card-title green">Payment Options</h3>
          <select name="payment" value={formData.payment} onChange={handleChange} required>
            <option value="">Select Payment</option>
            <option value="upi">UPI</option>
            <option value="card">Credit/Debit Card</option>
            <option value="wallet">Wallet</option>
            <option value="netbanking">Net Banking</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </div>

        {/* Submit */}
        <div className="submit-card">
          <button type="submit" onClick={handleSubmit} className="submit-btn">
            Confirm Booking
          </button>
        </div>
      </div>

      {/* CSS Styling */}
      <style>{`
      *{
      color:black;}
        .booking-container {
          background: linear-gradient(105deg, #f2fbf4 69%, #e6f9df 100%);
          min-height: 100vh;
          padding: 42px 0;
        }
        .booking-grid {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media(min-width:768px) {
          .booking-grid { grid-template-columns: 1fr 1fr; }
        }
        .card {
          position: relative;
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          padding: 20px;
          border: 1px solid #f0f0f0;
          display: flex;
          flex-direction: column;
        }
        .accent-bar {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 7px;
          border-top-left-radius: 14px;
          border-top-right-radius: 14px;
          background: linear-gradient(90deg,#a7e9af 0%,#cdf2cb 100%);
        }
        .card-title {
          font-weight: bold;
          font-size: 18px;
          margin-bottom: 14px;
        }
        .card-title.green { color: #319553; }
        .card-title.gold { color: #9b885c; }
        .card-title.dark-green { color: #557c39; }
        .card-title.greenish { color: #368b61; }
        .card-title.forest { color: #3d7157; }
        .card-title.teal { color: #48926b; }

        input, select, textarea {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 10px 12px;
          margin-bottom: 10px;
          font-size: 15px;
          background: #fff;
          transition: all 0.3s ease;
        }
        input:focus, select:focus, textarea:focus {
          border-color: #319553;
          box-shadow: 0 0 0 3px rgba(49,149,83,0.2);
          outline: none;
        }
        textarea {
          resize: none;
          min-height: 80px;
        }
        .submit-card {
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .submit-btn {
          padding: 12px 30px;
          background: linear-gradient(90deg,#319553 60%,#9b885c 100%);
          color: #fff;
          font-size: 16px;
          border: none;
          border-radius: 10px;
          font-weight: bold;
          box-shadow: 0 4px 14px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default PestControlBooking;
