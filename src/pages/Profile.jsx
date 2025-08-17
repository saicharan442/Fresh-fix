import React, { useState, useRef } from "react";

export default function ProfilePage() {
  const [avatar, setAvatar] = useState(null);
  const [bio, setBio] = useState("Curious learner. Coffee-powered. 🚀");
  const [profile, setProfile] = useState({
    fullName: "Charan Kumar",
    email: "charan@example.com",
    phone: "+91 98765 43210",
    dob: "2003-05-21",
    gender: "Male",
    username: "charan_k",
    role: "User",
    joined: "2024-01-15",
    membership: "Gold Member",
  });
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    marketing: false,
  });
  const [stats] = useState({ orders: 12, followers: 180, following: 75, points: 940 });
  const [twoFA, setTwoFA] = useState(false);
  const fileInputRef = useRef(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target?.result);
    reader.readAsDataURL(file);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In real app, submit to API here
    alert("Profile saved ✔️");
  };

  const handlePassword = () => alert("Open change-password modal (stub)");
  const handleAddresses = () => alert("Open manage-addresses view (stub)");
  const handleLogout = () => alert("Logging out (stub)");

  return (
    <div className="page">
      <style>{`
        :root {
          --bg: #0b1220;
          --card: #111a2b;
          --muted: #000000ff;
          --text: #e2e8f0;
          --primary: #5b8cff;
          --primary-600: #3f6ff0;
          --accent: #22d3ee;
          --success: #22c55e;
          --danger: #ef4444;
          --ring: rgba(91, 140, 255, 0.45);
          --border: #203048;
        }

        * { box-sizing: border-box; }
        .page { margin: 0;  background: #ffffff5d; color: var(--text); }

        .shell { max-width: 1100px; margin: 32px auto; padding: 25px 16px; }

        .header { display: grid; grid-template-columns: 120px 1fr auto; gap: 20px; align-items: center; background: linear-gradient(180deg, rgba(34,211,238,0.06), rgba(91,140,255,0.06)); border: 1px solid var(--border); padding: 20px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04); backdrop-filter: blur(6px); }

        .avatar { width: 110px; height: 110px; border-radius: 50%; border: 3px solid var(--border); outline: 4px solid transparent; object-fit: cover; background: #0a0f1c; display: block; }
        .avatar-wrap { position: relative; }
        .avatar-edit { position: absolute; right: -6px; bottom: -6px; background: var(--primary); border: none; color: white; font-weight: 600; padding: 8px 10px; border-radius: 999px; cursor: pointer; box-shadow: 0 6px 18px rgba(91,140,255,0.45); transition: transform .15s ease; }
        .avatar-edit:hover { transform: translateY(-1px); }

        .head-main h1 { margin: 0; font-size: 1.6rem; letter-spacing: 0.2px; }
        .head-main p { margin: 6px 0 0; color: var(--muted); }

        .head-actions { display: flex; gap: 10px; }
        .btn { height: 40px; padding: 0 14px; border-radius: 12px; border: 1px solid var(--border); background: #0f172a; color: var(--text); cursor: pointer; font-weight: 600; transition: box-shadow .15s ease, transform .1s ease, border-color .2s ease; }
        .btn.primary { background: linear-gradient(180deg, var(--primary), var(--primary-600)); border-color: transparent; box-shadow: 0 8px 20px var(--ring); }
        .btn.ghost { background: transparent; }
        .btn:hover { transform: translateY(-1px); }

        .grid { margin-top: 22px; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 22px; }
        @media (max-width: 980px) { .grid { grid-template-columns: 1fr; } .header { grid-template-columns: 100px 1fr; } .head-actions { grid-column: 1 / -1; justify-content: flex-start; } }

        .card { background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border: 1px solid var(--border); border-radius: 18px; padding: 18px; box-shadow: 0 12px 34px rgba(0,0,0,0.35); }
        .card h2 { margin: 0 0 14px; font-size: 1.05rem; letter-spacing: 0.3px; }
        .subtle { color: var(--muted); font-weight: 500; }

        form .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        form .row-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        @media (max-width: 720px) { form .row, form .row-3 { grid-template-columns: 1fr; } }

        label { display: block; font-size: 0.9rem; color: var(--muted); margin-bottom: 6px; }
        input, select, textarea { width: 100%; padding: 12px 12px; border-radius: 12px; border: 1px solid var(--border); background: #0e1526; color: var(--text); outline: none; transition: border-color .2s ease, box-shadow .2s ease; }
        textarea { min-height: 88px; resize: vertical; }
        input:focus, select:focus, textarea:focus { border-color: var(--primary); box-shadow: 0 0 0 4px var(--ring); }

        .section-actions { display: flex; gap: 10px; margin-top: 12px; }
        .btn.success { background: linear-gradient(180deg, #34d399, #10b981); border-color: transparent; box-shadow: 0 8px 20px rgba(16,185,129,0.35); }
        .btn.warn { background: linear-gradient(180deg, #f59e0b, #d97706); border-color: transparent; }
        .btn.danger { background: linear-gradient(180deg, #ef4444, #dc2626); border-color: transparent; }

        .toggle { position: relative; width: 48px; height: 28px; background: #1a2640; border-radius: 999px; border: 1px solid var(--border); cursor: pointer; transition: background .15s ease; display: inline-flex; align-items: center; padding: 2px; }
        .toggle.on { background: #123466; border-color: #1e3a8a; }
        .knob { height: 22px; width: 22px; background: white; border-radius: 999px; transform: translateX(0); transition: transform .15s ease; }
        .toggle.on .knob { transform: translateX(20px); }

        .list { display: grid; gap: 10px; }
        .list-item { display: flex; justify-content: space-between; align-items: center; background: #0f1629; border: 1px solid var(--border); padding: 12px 14px; border-radius: 12px; }
        .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .kpi { background: #0f1629; border: 1px solid var(--border); padding: 14px; border-radius: 14px; text-align: center; }
        .kpi .value { display: block; font-size: 1.3rem; font-weight: 800; margin-top: 4px; }

        .muted-link { color: var(--muted); text-decoration: underline dotted; cursor: pointer; }
      `}</style>

      <div className="shell">
        {/* Profile Header */}
        <section className="header">
          <div className="avatar-wrap">
            <img
              className="avatar"
              src={
                avatar ||
                "https://api.dicebear.com/9.x/thumbs/svg?seed=charan&backgroundColor=b6e3f4,c0aede,d1d4f9"
              }
              alt="Profile"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              style={{ display: "none" }}
            />
            <button className="avatar-edit" onClick={() => fileInputRef.current?.click()}>
              Change
            </button>
          </div>

          <div className="head-main">
            <h1>{profile.fullName}</h1>
            <p className="subtle">@{profile.username} • {profile.role} • Joined {profile.joined}</p>
            <p style={{ marginTop: 8 }}>
              <span className="subtle">Bio:</span> {bio}
            </p>
          </div>

          <div className="head-actions">
            <button className="btn ghost" onClick={() => setBio("Exploring new tech. ✨")}>Random Bio</button>
            <button className="btn primary" onClick={handleSave}>Save Changes</button>
          </div>
        </section>

        <div className="grid">
          {/* Left column */}
          <div className="left">
            {/* Personal Information */}
            <section className="card">
              <h2>Personal Information</h2>
              <form onSubmit={handleSave}>
                <div className="row">
                  <div>
                    <label>Full name</label>
                    <input name="fullName" value={profile.fullName} onChange={handleChange} placeholder="Your full name" />
                  </div>
                  <div>
                    <label>Email ID</label>
                    <input name="email" type="email" value={profile.email} onChange={handleChange} placeholder="you@domain.com" />
                  </div>
                </div>
                <div className="row">
                  <div>
                    <label>Phone number</label>
                    <input name="phone" value={profile.phone} onChange={handleChange} placeholder="+91" />
                  </div>
                  <div>
                    <label>Date of birth</label>
                    <input name="dob" type="date" value={profile.dob} onChange={handleChange} />
                  </div>
                </div>
                <div className="row">
                  <div>
                    <label>Gender</label>
                    <select name="gender" value={profile.gender} onChange={handleChange}>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Non-binary</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>
                  <div>
                    <label>Short bio / tagline</label>
                    <input value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Say something about you" />
                  </div>
                </div>

                <div className="section-actions">
                  <button className="btn success" type="submit">Save Personal Info</button>
                  <button className="btn warn" type="button" onClick={() => alert("Reverted (stub)")}>Revert</button>
                </div>
              </form>
            </section>

            {/* Account Details */}
            <section className="card">
              <h2>Account Details</h2>
              <div className="row">
                <div>
                  <label>Username / ID</label>
                  <input name="username" value={profile.username} onChange={handleChange} />
                </div>
                <div>
                  <label>Role</label>
                  <select name="role" value={profile.role} onChange={handleChange}>
                    <option>Admin</option>
                    <option>User</option>
                    <option>Seller</option>
                    <option>Moderator</option>
                  </select>
                </div>
              </div>
              <div className="row">
                <div>
                  <label>Joined date</label>
                  <input name="joined" type="date" value={profile.joined} onChange={handleChange} />
                </div>
                <div>
                  <label>Membership details</label>
                  <input name="membership" value={profile.membership} onChange={handleChange} />
                </div>
              </div>
            </section>

            {/* Security & Logout */}
            <section className="card">
              <h2>Security & Logout</h2>
              <div className="list" style={{ marginBottom: 12 }}>
                <div className="list-item">
                  <div>
                    <strong>Two-factor authentication</strong>
                    <div className="subtle">Add a second step to keep your account secure</div>
                  </div>
                  <button
                    className={`toggle ${twoFA ? "on" : ""}`}
                    onClick={() => setTwoFA((v) => !v)}
                    aria-label="Toggle 2FA"
                  >
                    <span className="knob" />
                  </button>
                </div>
                <div className="list-item">
                  <div>
                    <strong>Privacy settings</strong>
                    <div className="subtle">Manage profile visibility and data sharing</div>
                  </div>
                  <span className="muted-link" onClick={() => alert("Open privacy settings (stub)")}>Open</span>
                </div>
              </div>
              <div className="section-actions">
                <button className="btn" onClick={() => alert("Security review (stub)")}>Run Security Check</button>
                <button className="btn danger" onClick={handleLogout}>Logout</button>
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className="right">
            {/* Settings / Actions */}
            <section className="card">
              <h2>Settings / Actions</h2>
              <div className="list">
                <div className="list-item">
                  <div>
                    <strong>Edit Profile</strong>
                    <div className="subtle">Update your personal information and bio</div>
                  </div>
                  <span className="muted-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Go</span>
                </div>
                <div className="list-item">
                  <div>
                    <strong>Change Password</strong>
                    <div className="subtle">Use a strong, unique password</div>
                  </div>
                  <button className="btn" onClick={handlePassword}>Change</button>
                </div>
                <div className="list-item">
                  <div>
                    <strong>Manage Addresses</strong>
                    <div className="subtle">Home, work, and delivery locations</div>
                  </div>
                  <button className="btn" onClick={handleAddresses}>Open</button>
                </div>
                <div className="list-item">
                  <div>
                    <strong>Notification preferences</strong>
                    <div className="subtle">Choose when and how we contact you</div>
                  </div>
                  <span />
                </div>
                {/* Notification toggles */}
                <div className="list-item">
                  <span>Email notifications</span>
                  <button
                    className={`toggle ${notifications.email ? "on" : ""}`}
                    onClick={() => setNotifications((n) => ({ ...n, email: !n.email }))}
                  >
                    <span className="knob" />
                  </button>
                </div>
                <div className="list-item">
                  <span>SMS notifications</span>
                  <button
                    className={`toggle ${notifications.sms ? "on" : ""}`}
                    onClick={() => setNotifications((n) => ({ ...n, sms: !n.sms }))}
                  >
                    <span className="knob" />
                  </button>
                </div>
                <div className="list-item">
                  <span>Push notifications</span>
                  <button
                    className={`toggle ${notifications.push ? "on" : ""}`}
                    onClick={() => setNotifications((n) => ({ ...n, push: !n.push }))}
                  >
                    <span className="knob" />
                  </button>
                </div>
                <div className="list-item">
                  <span>Marketing emails</span>
                  <button
                    className={`toggle ${notifications.marketing ? "on" : ""}`}
                    onClick={() => setNotifications((n) => ({ ...n, marketing: !n.marketing }))}
                  >
                    <span className="knob" />
                  </button>
                </div>
              </div>
            </section>

            {/* Statistics */}
          </div>
        </div>
      </div>
    </div>
  );
}
