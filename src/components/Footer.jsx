export default function Footer() {
  return (
    <>
      <footer className="footer">
        <p>
          📧 Email:{" "}
          <a href="mailto:2200080036aids@gmail.com">
            2200080036aids@gmail.com
          </a>
        </p>
        <p>📞 Contact: 9177227914</p>
        <p>© {new Date().getFullYear()} Fresh & Fix. All rights reserved.</p>
      </footer>

      <style>{`
        .footer {
          background-color: #2d2d2d;
          color: white;
          text-align: center;
          padding: 16px;
          margin-top: 20px;
        }

        .footer a {
          color: #ff7f50;
          text-decoration: none;
        }

        .footer a:hover {
          text-decoration: underline;
        }

        .footer p {
          margin: 6px 0;
          font-size: 0.95rem;
        }
      `}</style>
    </>
  );
}
