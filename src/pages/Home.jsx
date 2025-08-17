// src/pages/Home.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const suggestions = [
    { label: "Vegetables", path: "/essentials/vegetables" },
    { label: "Milk", path: "/essentials/milk" },
    { label: "Electrical Repair", path: "/services/electrical" },
    { label: "AC & Appliances", path: "/services/ac-appliances" },
    { label: "Plumbing", path: "/services/plumbing" },
    { label: "Cleaning", path: "/services/cleaning" },
    { label: "Furniture", path: "/services/furniture" },
    { label: "Pest Control", path: "/services/pest-control" },
    { label: "Painting", path: "/services/painting" },
    { label: "Moving", path: "/services/moving" },
    { label: "Garbage Pickup", path: "/services/garbage" },
    { label: "Misc Services", path: "/services/misc" },
  ];

  const filtered = query
    ? suggestions.filter((s) => s.label.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : suggestions.slice(0, 6);

  function onSubmit(e) {
    e.preventDefault();
    if (filtered.length > 0) navigate(filtered[0].path);
  }

  return (
    <>
      <section className="home">
        <div className="hero-text">
              <h1>Fresh & Fix</h1>
              <p>Your all-in-one apartment essentials & services platform.</p>
              <form className="searchbar" onSubmit={onSubmit}>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search e.g. Plumbing, Milk, Vegetables"
                  aria-label="Search services"
                />
                <button type="submit">Search</button>
                {query && (
                  <ul className="suggestions" role="listbox">
                    {filtered.length === 0 ? (
                      <li className="muted">No matches. Try another term.</li>
                    ) : (
                      filtered.map((s) => (
                        <li key={s.path}>
                          <button type="button" onClick={() => navigate(s.path)}>
                            {s.label}
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                )}
              </form>
              <div className="cta-row">
                <Link to="/select-apartment" className="btn primary">Get Started</Link>
                <Link to="/book" className="btn">Quick Book</Link>
                <Link to="/track" className="btn">Track Order</Link>
              </div>
            </div>
        <div className="overlay">
           
          <div className="hero">
           
            <div className="hero-card">
              <div className="stat">
                <span className="stat-num">12+</span>
                <span className="stat-label">Service Categories</span>
              </div>
              <div className="stat">
                <span className="stat-num">5k+</span>
                <span className="stat-label">Orders Fulfilled</span>
              </div>
              <div className="stat">
                <span className="stat-num">4.8★</span>
                <span className="stat-label">Avg Rating</span>
              </div>
            </div>
          </div>

          <div className="sections">
            <h2>Shop Essentials</h2>
            <div className="grid">
              <Link to="/essentials/vegetables" className="card">
                <div className="card-emoji">🥦</div>
                <div className="card-title">Fresh Vegetables</div>
                <div className="card-sub">Daily farm-fresh picks</div>
              </Link>
              <Link to="/essentials/milk" className="card">
                <div className="card-emoji">🥛</div>
                <div className="card-title">Milk & Dairy</div>
                <div className="card-sub">Morning delivery</div>
              </Link>
              
            </div>

            <h2 className="mt">Home Services</h2>
            <div className="grid">
              <Link to="/services/electrical" className="card">
                <div className="card-emoji">🔌</div>
                <div className="card-title">Electrical</div>
                <div className="card-sub">Repairs & installs</div>
              </Link>
              <Link to="/services/plumbing" className="card">
                <div className="card-emoji">🚰</div>
                <div className="card-title">Plumbing</div>
                <div className="card-sub">Leaks & fittings</div>
              </Link>
              
              <Link to="/services/cleaning" className="card">
                <div className="card-emoji">🧹</div>
                <div className="card-title">Cleaning</div>
                <div className="card-sub">Homes & sofas</div>
              </Link>
              <Link to="/services/pest-control" className="card">
                <div className="card-emoji">🐜</div>
                <div className="card-title">Pest Control</div>
                <div className="card-sub">Safe & effective</div>
              </Link>
              <Link to="/services/painting" className="card">
                <div className="card-emoji">🎨</div>
                <div className="card-title">Painting</div>
                <div className="card-sub">Interior & exterior</div>
              </Link>
              <Link to="/services/moving" className="card">
                <div className="card-emoji">🚚</div>
                <div className="card-title">Moving</div>
                <div className="card-sub">Packers & movers</div>
              </Link>
              <Link to="/services/garbage" className="card">
                <div className="card-emoji">🗑️</div>
                <div className="card-title">Garbage</div>
                <div className="card-sub">Pickup & disposal</div>
              </Link>
              <Link to="/services/misc" className="card">
                <div className="card-emoji">🧰</div>
                <div className="card-title">Misc</div>
                <div className="card-sub">Handyman & more</div>
              </Link>
            </div>
          </div>

          <div className="promo">
            <div className="promo-card">
              <div>
                <h3>Feedback</h3>
                <p>Give rating for working progress of the website and delivery</p>
              </div>
              <Link to="/feedback" className="btn primary">Feedback</Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .home {
          position: relative;
          min-height: 100vh;
          background-image: url('/assets/background image.jpg'); /* 👈 put your bg.jpg in public/assets */
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .overlay {
          background: rgba(255, 255, 255, 0.82); /* dim overlay for readability */
          padding: 24px;
        }
        .hero-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  justify-content: center;
  height: 100vh;

  /* splash effect */
  background: linear-gradient(to top, white 10%, transparent 100%);
}

        .hero-text h1 { font-size: 2.2rem; margin: 0 0 8px;color: #111; }
        .hero-text p { margin: 0 0 16px; color: #333; }
        .searchbar { position: relative; display: flex; gap: 8px; }
        .searchbar input { flex: 1; padding: 12px 14px;width:400px; border: 1px solid #ddd; border-radius: 10px; outline: none; }
        .searchbar input:focus { border-color: #999; box-shadow: 0 0 0 3px rgba(0,0,0,0.06); }
        .searchbar button { padding: 12px 16px; border-radius: 10px; border: none; cursor: pointer; background: #111; color: #fff; }
        .suggestions { position: absolute; top: 48px; left: 0; right: 0; background: #fff; border: 1px solid #eee; border-radius: 12px; padding: 6px; max-height: 240px; overflow: auto; z-index: 10; box-shadow: 0 6px 24px rgba(0,0,0,0.08); }
        .suggestions li { list-style: none; }
        .suggestions li + li { margin-top: 4px; }
        .suggestions button { width: 100%; text-align: left; background: transparent; border: none; padding: 10px 12px; border-radius: 8px; cursor: pointer; }
        .suggestions button:hover { background: #f5f5f5; }
        .muted { color: #888; padding: 8px 12px; }

        .cta-row { display: flex; gap: 10px; margin-top: 14px; }
        .btn { display: inline-flex; align-items: center; justify-content: center;padding: 5px 15px; border: 1px solid #111; border-radius: 12px; text-decoration: none; color: #111; font-weight: 600; transition: transform .05s ease; }
        .btn:hover { transform: translateY(-1px); }
        .btn.primary { background: #111; color: #fff; }

        .hero-card { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #111; color: #fff; padding: 18px; border-radius: 16px; }
        .stat { text-align: center; }
        .stat-num { font-size: 1.4rem; font-weight: 800; display: block; }
        .stat-label { font-size: .9rem; color: #cfcfcf; }

        .sections { margin-top: 28px; }
        .sections h2 { margin: 0 0 12px; }
        .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
        .card { display: block; padding: 16px; border: 1px solid #eee; border-radius: 16px; text-decoration: none; color: inherit; background: #fff; transition: box-shadow .2s ease, transform .08s ease; }
        .card:hover { box-shadow: 0 12px 28px rgba(0,0,0,0.08); transform: translateY(-2px); }
        .card-emoji { font-size: 1.6rem; }
        .card-title { font-weight: 700; margin-top: 8px; }
        .card-sub { color: #666; font-size: .9rem; margin-top: 2px; }
        .mt { margin-top: 18px; }

        .promo { margin-top: 28px; }
        .promo-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; border-radius: 16px; background: linear-gradient(135deg, #f6f7ff, #fefefe); border: 1px solid #eee; }

        @media (max-width: 900px) { .hero { grid-template-columns: 1fr; } .hero-card { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 640px) {
          .grid { grid-template-columns: 1fr; }
          .hero-card { grid-template-columns: 1fr 1fr 1fr; }
          .cta-row { flex-wrap: wrap; }
        }
      `}</style>
    </>
  );
}
