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
export default BookingsPage;