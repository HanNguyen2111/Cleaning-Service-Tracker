// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   // const [count, setCount] = useState(0)

//   // return (
//   //   <>
//   //     <div>
//   //       <a href="https://vite.dev" target="_blank">
//   //         <img src={viteLogo} className="logo" alt="Vite logo" />
//   //       </a>
//   //       <a href="https://react.dev" target="_blank">
//   //         <img src={reactLogo} className="logo react" alt="React logo" />
//   //       </a>
//   //     </div>
//   //     <h1>Vite + React</h1>
//   //     <div className="card">
//   //       <button onClick={() => setCount((count) => count + 1)}>
//   //         count is {count}
//   //       </button>
//   //       <p>
//   //         Edit <code>src/App.jsx</code> and save to test HMR
//   //       </p>
//   //     </div>
//   //     <p className="read-the-docs">
//   //       Click on the Vite and React logos to learn more
//   //     </p>
//   //   </>
//   // )
// }

// export default App
import { useState } from "react";


// ── Mock Data ─────────────────────────────────────────────────────────────────
const MOCK_CUSTOMERS = [
  { id: "c1", name: "Alex Johnson", email: "alex@example.com", phone: "0412 345 678", address: "123 Main St, Melbourne", created_at: "2023-10-01" },
  { id: "c2", name: "Sarah Miller", email: "sarah@example.com", phone: "0499 888 777", address: "45 high St, Sydney", created_at: "2023-11-15" }
];

const MOCK_STAFF = [
  { id: "s1", name: "John Doe", is_active: true },
  { id: "s2", name: "Jane Smith", is_active: true }
];

const MOCK_BOOKINGS = [
  { 
    id: "b1", 
    customer_id: "c1", 
    staff_id: "s1", 
    service_date: "2024-05-20", 
    time_slot: "09:00", 
    service_type: "Deep Clean", 
    status: "confirmed", 
    price: 150 
  }
];

const SERVICE_TYPES = ["Regular Clean", "Deep Clean", "Move-Out Clean", "End of Lease", "Spring Clean"];
const TIME_SLOTS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const STATUS_OPTIONS = ["pending", "confirmed", "completed", "cancelled"];

// ── Helpers ───────────────────────────────────────────────────────────────────
const statusStyle = (s) => ({
  pending:   { bg: "#FFF8E7", color: "#B07D00", dot: "#F5C518" },
  confirmed: { bg: "#E8F4FD", color: "#1A6FA8", dot: "#3B9EE8" },
  completed: { bg: "#EAFAF1", color: "#1A7A40", dot: "#34C471" },
  cancelled: { bg: "#FDECEA", color: "#9B2A1A", dot: "#E8533B" },
}[s] || { bg: "#F5F5F5", color: "#666", dot: "#aaa" });

const getCustomer = (customers, id) => customers.find(c => c.id === id);
const getStaff = (id) => MOCK_STAFF.find(s => s.id === id);
const fmtDate = (d) => new Date(d).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
const uid = () => Math.random().toString(36).slice(2, 10);

// ── Styles ────────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: 'DM Sans', sans-serif; background: #F8F7F5; color: #1A1A1A; }

  .app { display: flex; min-height: 100vh; }

  /* Sidebar */
  .sidebar {
    width: 220px; min-height: 100vh; background: #1A1A1A; color: #fff;
    display: flex; flex-direction: column; padding: 0; flex-shrink: 0;
    position: fixed; top: 0; left: 0; bottom: 0;
  }
  .sidebar-logo {
    padding: 28px 24px 24px;
    border-bottom: 1px solid #2D2D2D;
  }
  .sidebar-logo h1 {
    font-family: 'DM Serif Display', serif;
    font-size: 18px; font-weight: 400; letter-spacing: -0.3px; color: #fff;
    line-height: 1.3;
  }
  .sidebar-logo span { color: #A0C878; }
  .sidebar-subtitle { font-size: 11px; color: #666; margin-top: 2px; letter-spacing: 0.5px; text-transform: uppercase; }
  .sidebar-nav { flex: 1; padding: 16px 12px; display: flex; flex-direction: column; gap: 2px; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    border-radius: 8px; cursor: pointer; font-size: 14px; font-weight: 400;
    color: #888; transition: all 0.15s ease; border: none; background: none; width: 100%; text-align: left;
  }
  .nav-item:hover { background: #2A2A2A; color: #fff; }
  .nav-item.active { background: #A0C878; color: #1A1A1A; font-weight: 500; }
  .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .sidebar-footer { padding: 16px 24px; border-top: 1px solid #2D2D2D; font-size: 12px; color: #555; }

  /* Main */
  .main { margin-left: 220px; flex: 1; padding: 40px 40px 60px; }
  .page-header { margin-bottom: 32px; }
  .page-title { font-family: 'DM Serif Display', serif; font-size: 28px; font-weight: 400; color: #1A1A1A; letter-spacing: -0.5px; }
  .page-subtitle { font-size: 14px; color: #888; margin-top: 4px; }

  /* Cards */
  .card {
    background: #fff; border-radius: 14px; border: 1px solid #EBEBEB;
    padding: 24px; margin-bottom: 20px;
  }

  /* Table */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  thead th {
    text-align: left; padding: 12px 16px; font-size: 11px; font-weight: 500;
    color: #999; text-transform: uppercase; letter-spacing: 0.6px;
    border-bottom: 1px solid #F0F0F0;
  }
  tbody tr { border-bottom: 1px solid #F7F7F7; transition: background 0.1s; }
  tbody tr:hover { background: #FAFAFA; }
  tbody td { padding: 14px 16px; color: #333; vertical-align: middle; }
  tbody tr:last-child { border-bottom: none; }

  /* Status badge */
  .badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 500;
  }
  .badge-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 18px; border-radius: 8px; font-size: 13px; font-weight: 500;
    cursor: pointer; border: none; transition: all 0.15s; font-family: 'DM Sans', sans-serif;
  }
  .btn-primary { background: #1A1A1A; color: #fff; }
  .btn-primary:hover { background: #333; }
  .btn-ghost { background: transparent; color: #666; border: 1px solid #E5E5E5; }
  .btn-ghost:hover { background: #F5F5F5; }
  .btn-danger { background: #FDECEA; color: #9B2A1A; }
  .btn-danger:hover { background: #F5D0CC; }
  .btn-sm { padding: 6px 12px; font-size: 12px; }

  /* Inputs */
  .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; }
  .form-label { font-size: 12px; font-weight: 500; color: #555; letter-spacing: 0.3px; }
  .form-input, .form-select, .form-textarea {
    padding: 10px 14px; border: 1px solid #E5E5E5; border-radius: 8px;
    font-size: 14px; color: #1A1A1A; background: #fff; font-family: 'DM Sans', sans-serif;
    transition: border 0.15s;
    width: 100%;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus {
    outline: none; border-color: #1A1A1A;
  }
  .form-textarea { resize: vertical; min-height: 80px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  /* Topbar actions */
  .topbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .search-input {
    padding: 9px 14px 9px 36px; border: 1px solid #E5E5E5; border-radius: 8px;
    font-size: 14px; color: #1A1A1A; background: #fff; font-family: 'DM Sans', sans-serif;
    width: 260px; transition: border 0.15s;
  }
  .search-input:focus { outline: none; border-color: #1A1A1A; }
  .search-wrap { position: relative; }
  .search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #bbb; font-size: 14px; pointer-events: none; }

  /* Modal */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.35);
    display: flex; align-items: center; justify-content: center; z-index: 100;
    backdrop-filter: blur(2px);
  }
  .modal {
    background: #fff; border-radius: 16px; padding: 32px; width: 540px; max-width: 95vw;
    max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  }
  .modal-title { font-family: 'DM Serif Display', serif; font-size: 22px; margin-bottom: 24px; }
  .modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 24px; padding-top: 20px; border-top: 1px solid #F0F0F0; }

  /* Empty state */
  .empty-state { text-align: center; padding: 60px 20px; color: #aaa; }
  .empty-state-icon { font-size: 40px; margin-bottom: 12px; }
  .empty-state p { font-size: 14px; }

  /* Customer card grid */
  .customer-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
  .customer-card {
    background: #fff; border: 1px solid #EBEBEB; border-radius: 14px; padding: 20px;
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .customer-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.07); transform: translateY(-1px); }
  .customer-avatar {
    width: 40px; height: 40px; border-radius: 50%; background: #F0F0F0;
    display: flex; align-items: center; justify-content: center;
    font-weight: 600; font-size: 15px; color: #555; margin-bottom: 12px;
  }
  .customer-name { font-weight: 600; font-size: 15px; margin-bottom: 6px; }
  .customer-detail { font-size: 13px; color: #888; margin-bottom: 3px; }
  .customer-actions { display: flex; gap: 8px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #F5F5F5; }

  /* Filter chips */
  .filter-chips { display: flex; gap: 8px; flex-wrap: wrap; }
  .chip {
    padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 500;
    cursor: pointer; border: 1px solid #E5E5E5; background: #fff; color: #666;
    transition: all 0.15s; font-family: 'DM Sans', sans-serif;
  }
  .chip.active { background: #1A1A1A; color: #fff; border-color: #1A1A1A; }
  .chip:hover:not(.active) { background: #F5F5F5; }

  /* Select status inline */
  .status-select {
    padding: 4px 8px; border-radius: 6px; font-size: 12px; border: 1px solid #E5E5E5;
    font-family: 'DM Sans', sans-serif; background: #fff; cursor: pointer;
  }

  .divider { height: 1px; background: #F0F0F0; margin: 0 -24px 24px; }

  /* Stat strip */
  .stat-strip { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
  .stat-item { background: #fff; border: 1px solid #EBEBEB; border-radius: 12px; padding: 16px 20px; flex: 1; min-width: 140px; }
  .stat-value { font-family: 'DM Serif Display', serif; font-size: 26px; color: #1A1A1A; }
  .stat-label { font-size: 12px; color: #999; margin-top: 2px; }

  @media (max-width: 768px) {
    .sidebar { display: none; }
    .main { margin-left: 0; padding: 20px; }
    .form-row { grid-template-columns: 1fr; }
  }
`;

// ── Status Badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const s = statusStyle(status);
  return (
    <span className="badge" style={{ background: s.bg, color: s.color }}>
      <span className="badge-dot" style={{ background: s.dot }} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// ── Booking Form Modal ────────────────────────────────────────────────────────
function BookingFormModal({ customers, booking, onSave, onClose }) {
  const isEdit = !!booking;
  const [form, setForm] = useState(booking || {
    customer_id: "", staff_id: "", service_date: "", time_slot: "09:00",
    service_type: "Regular Clean", status: "pending", notes: "", price: "",
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customer_id || !form.service_date) return;
    onSave({ ...form, id: booking?.id || "b" + uid(), price: Number(form.price) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{isEdit ? "Edit Booking" : "New Booking"}</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Customer *</label>
            <select className="form-select" value={form.customer_id} onChange={e => set("customer_id", e.target.value)} required>
              <option value="">Select customer...</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="form-input" type="date" value={form.service_date} onChange={e => set("service_date", e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Time Slot</label>
              <select className="form-select" value={form.time_slot} onChange={e => set("time_slot", e.target.value)}>
                {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Service Type</label>
              <select className="form-select" value={form.service_type} onChange={e => set("service_type", e.target.value)}>
                {SERVICE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Assigned Staff</label>
              <select className="form-select" value={form.staff_id} onChange={e => set("staff_id", e.target.value)}>
                <option value="">Unassigned</option>
                {MOCK_STAFF.filter(s => s.is_active).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price ($)</label>
              <input className="form-input" type="number" placeholder="0.00" value={form.price} onChange={e => set("price", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={e => set("status", e.target.value)}>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-textarea" placeholder="Any special instructions..." value={form.notes} onChange={e => set("notes", e.target.value)} />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">💾 {isEdit ? "Save Changes" : "Create Booking"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Customer Form Modal ───────────────────────────────────────────────────────
function CustomerFormModal({ customer, onSave, onClose }) {
  const isEdit = !!customer;
  const [form, setForm] = useState(customer || { name: "", email: "", phone: "", address: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onSave({ ...form, id: customer?.id || "c" + uid(), created_at: customer?.created_at || new Date().toISOString().slice(0, 10) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{isEdit ? "Edit Customer" : "New Customer"}</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className="form-input" placeholder="Jane Smith" value={form.name} onChange={e => set("name", e.target.value)} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="jane@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" placeholder="04xx xxx xxx" value={form.phone} onChange={e => set("phone", e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Address</label>
            <input className="form-input" placeholder="123 Example St, Suburb VIC 3000" value={form.address} onChange={e => set("address", e.target.value)} />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">💾 {isEdit ? "Save Changes" : "Add Customer"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Bookings Page ─────────────────────────────────────────────────────────────
function BookingsPage({ bookings, customers, setBookings }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null); // null | 'new' | booking object

  const filtered = bookings.filter(b => {
    const c = getCustomer(customers, b.customer_id);
    const matchSearch = !search || c?.name.toLowerCase().includes(search.toLowerCase()) || b.service_type.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || b.status === filter;
    return matchSearch && matchFilter;
  });

  const handleSave = (b) => {
    setBookings(prev => modal?.id ? prev.map(x => x.id === b.id ? b : x) : [b, ...prev]);
    setModal(null);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this booking?")) setBookings(prev => prev.filter(b => b.id !== id));
  };

  const handleStatusChange = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const counts = STATUS_OPTIONS.reduce((acc, s) => ({ ...acc, [s]: bookings.filter(b => b.status === s).length }), {});

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Bookings</div>
        <div className="page-subtitle">Manage all cleaning appointments</div>
      </div>

      <div className="stat-strip">
        {[["All", bookings.length, "#F8F7F5"], ["Pending", counts.pending, "#FFF8E7"], ["Confirmed", counts.confirmed, "#E8F4FD"], ["Completed", counts.completed, "#EAFAF1"]].map(([label, val, bg]) => (
          <div className="stat-item" key={label} style={{ background: bg }}>
            <div className="stat-value">{val}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="topbar">
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input className="search-input" placeholder="Search customer or service..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="filter-chips">
              {["all", ...STATUS_OPTIONS].map(s => (
                <button key={s} className={`chip${filter === s ? " active" : ""}`} onClick={() => setFilter(s)}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setModal("new")}>+ New Booking</button>
        </div>

        <div className="table-wrap">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <p>No bookings found</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Staff</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.sort((a, b) => new Date(b.service_date) - new Date(a.service_date)).map(b => {
                  const cust = getCustomer(customers, b.customer_id);
                  const staff = getStaff(b.staff_id);
                  return (
                    <tr key={b.id}>
                      <td>
                        <div style={{ fontWeight: 500 }}>{cust?.name || "—"}</div>
                        <div style={{ fontSize: 12, color: "#aaa" }}>{cust?.phone}</div>
                      </td>
                      <td>{b.service_type}</td>
                      <td>
                        <div>{fmtDate(b.service_date)}</div>
                        <div style={{ fontSize: 12, color: "#aaa" }}>{b.time_slot}</div>
                      </td>
                      <td style={{ color: staff ? "#333" : "#bbb" }}>{staff?.name || "Unassigned"}</td>
                      <td style={{ fontWeight: 500 }}>${b.price}</td>
                      <td>
                        <select
                          className="status-select"
                          value={b.status}
                          onChange={e => handleStatusChange(b.id, e.target.value)}
                          style={{ background: statusStyle(b.status).bg, color: statusStyle(b.status).color }}
                        >
                          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "6px" }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => setModal(b)}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.id)}>Del</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modal && (
        <BookingFormModal
          customers={customers}
          booking={modal === "new" ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

// ── Customers Page ────────────────────────────────────────────────────────────
function CustomersPage({ customers, setCustomers, bookings }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const filtered = customers.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  );

  const handleSave = (c) => {
    setCustomers(prev => modal?.id ? prev.map(x => x.id === c.id ? c : x) : [c, ...prev]);
    setModal(null);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this customer? Their bookings will remain.")) {
      setCustomers(prev => prev.filter(c => c.id !== id));
    }
  };

  const bookingCount = (id) => bookings.filter(b => b.customer_id === id).length;
  const initials = (name) => name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  const avatarColor = (name) => {
    const colors = ["#D4E8C2", "#C2D8E8", "#E8D4C2", "#E8C2D4", "#D4C2E8"];
    return colors[name.charCodeAt(0) % colors.length];
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Customers</div>
        <div className="page-subtitle">{customers.length} total customers</div>
      </div>

      <div className="topbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Search by name, email or phone..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={() => setModal("new")}>+ Add Customer</button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <p>No customers found</p>
        </div>
      ) : (
        <div className="customer-grid">
          {filtered.map(c => (
            <div className="customer-card" key={c.id}>
              <div className="customer-avatar" style={{ background: avatarColor(c.name) }}>{initials(c.name)}</div>
              <div className="customer-name">{c.name}</div>
              {c.email && <div className="customer-detail">✉️ {c.email}</div>}
              {c.phone && <div className="customer-detail">📞 {c.phone}</div>}
              {c.address && <div className="customer-detail" style={{ fontSize: 12 }}>📍 {c.address}</div>}
              <div style={{ fontSize: 12, color: "#aaa", marginTop: 8 }}>
                {bookingCount(c.id)} booking{bookingCount(c.id) !== 1 ? "s" : ""} · Added {fmtDate(c.created_at)}
              </div>
              <div className="customer-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setModal(c)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <CustomerFormModal
          customer={modal === "new" ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
 function App() {
  const [page, setPage] = useState("bookings");
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);

  const nav = [
    { id: "bookings", label: "Bookings", icon: "📋" },
    { id: "new-booking", label: "New Booking", icon: "➕" },
    { id: "customers", label: "Customers", icon: "👥" },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <h1>Sparkle<span>.</span></h1>
            <div className="sidebar-subtitle">Cleaning Co.</div>
          </div>
          <nav className="sidebar-nav">
            {nav.map(n => (
              <button
                key={n.id}
                className={`nav-item${page === n.id ? " active" : ""}`}
                onClick={() => setPage(n.id === "new-booking" ? "bookings" : n.id)}
              >
                <span className="nav-icon">{n.icon}</span>
                {n.label}
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">Internal use only · v1.0</div>
        </aside>

        <main className="main">
          {(page === "bookings" || page === "new-booking") && (
            <BookingsPage bookings={bookings} customers={customers} setBookings={setBookings} />
          )}
          {page === "customers" && (
            <CustomersPage customers={customers} setCustomers={setCustomers} bookings={bookings} />
          )}
        </main>
      </div>
    </>
  );
}
export default App;