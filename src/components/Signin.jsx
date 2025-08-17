export default function SignIn() {
  return (
    <>
      <div className="signin-container">
        {/* Logo Section */}
        <div className="logo">Fresh & Fix</div>

        {/* Heading */}
        <h2 className="signin-heading">Welcome Back</h2>

        {/* Sign In Form */}
        <form className="signin-form">
          <input type="text" placeholder="Email or Username" required />
          <input type="password" placeholder="Password" required />

          <div className="form-options">
            <label>
              <input type="checkbox" /> Remember Me
            </label>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" className="signin-btn">Sign In</button>
        </form>
      </div>

      <style>{`
        .signin-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: #ffffffaa;
        }

        .logo {
          font-size: 2rem;
          font-weight: bold;
          color: #000000ff;
          margin-bottom: 20px;
        }

        .signin-heading {
          font-size: 1.8rem;
          color: #000000ff;
          margin-bottom: 30px;
        }

        .signin-form {
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          gap: 15px;
          width: 100%;
          max-width: 350px;
        }

        .signin-form input[type="text"],
        .signin-form input[type="password"] {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
        }

        .signin-form input:focus {
          outline: none;
          border-color: #ff7f50;
          box-shadow: 0 0 5px rgba(255, 127, 80, 0.5);
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
        }

        .forgot-password {
          color: #ff5722;
          text-decoration: none;
        }

        .forgot-password:hover {
          text-decoration: underline;
        }

        .signin-btn {
          background-color: #ff7f50;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 12px;
          font-size: 1rem;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .signin-btn:hover {
          background-color: #ff5722;
        }
      `}</style>
    </>
  );
}