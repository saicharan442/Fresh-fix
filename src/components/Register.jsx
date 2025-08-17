
export default function Register() {
  return (
    <div className="register-container">
      <div className="register-box">
        <div className="logo">Fresh & Fix</div>
        <h2>Create Account</h2>
        <form>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone (optional)" />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          <div className="checkbox-row">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">I agree to the terms & conditions</label>
          </div>
          <button type="submit">Register</button>
        </form>
      </div>

      <style>{`
        .register-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #ffffffff, #f25d3016);
        }

        .register-box {
          background: #fff;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          width: 350px;
          text-align: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: #151413ff;
          margin-bottom: 10px;
        }

        h2 {
          margin-bottom: 20px;
          color: #333;
        }

        form input[type="text"],
        form input[type="email"],
        form input[type="tel"],
        form input[type="password"] {
          width: 100%;
          padding: 10px;
          margin: 10px 0;
          border: 1px solid #ccc;
          border-radius: 5px;
          font-size: 0.95rem;
        }

        .checkbox-row {
          display: flex;
          align-items: center;
          font-size: 0.85rem;
          margin: 10px 0;
        }

        .checkbox-row input {
          margin-right: 8px;
        }

        button {
          width: 100%;
          padding: 12px;
          background-color: #161414ff;
          border: none;
          border-radius: 5px;
          color: #fff;
          font-size: 1rem;
          cursor: pointer;
          transition: background 0.3s;
        }

        button:hover {
          background-color: #e64a19;
        }
      `}</style>
    </div>
  );
}
