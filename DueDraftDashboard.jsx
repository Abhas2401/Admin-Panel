import { useState } from "react";

const DB = {
  users: [
    { id: 1, name: "Arjun Sharma", email: "arjun@lexcorp.com", role: "Admin", plan: "Enterprise", status: "Active", joined: "2024-01-15", contracts: 42, avatar: "AS", color: "#2563eb" },
    { id: 2, name: "Priya Mehta", email: "priya@techlaw.in", role: "Member", plan: "Pro", status: "Active", joined: "2024-03-08", contracts: 28, avatar: "PM", color: "#7c3aed" },
    { id: 3, name: "Rahul Gupta", email: "rahul@startuplegal.io", role: "Viewer", plan: "Starter", status: "Active", joined: "2024-04-22", contracts: 11, avatar: "RG", color: "#16a34a" },
    { id: 4, name: "Anjali Singh", email: "anjali@novalaw.com", role: "Member", plan: "Pro", status: "Suspended", joined: "2024-02-11", contracts: 19, avatar: "AS", color: "#d97706" },
    { id: 5, name: "Vikram Nair", email: "vikram@corplaw.in", role: "Admin", plan: "Enterprise", status: "Active", joined: "2023-11-05", contracts: 67, avatar: "VN", color: "#e8380d" },
    { id: 6, name: "Sneha Reddy", email: "sneha@legalai.co", role: "Member", plan: "Pro", status: "Active", joined: "2024-05-01", contracts: 9, avatar: "SR", color: "#0891b2" },
  ],
  contracts: [
    { id: 1, title: "Software Development Agreement", client: "TechCorp Ltd", type: "Service", status: "Approved", risk: 24, pages: 18, date: "2026-05-20", clauses: 12 },
    { id: 2, title: "Employment Contract — VP Engineering", client: "NovaTech", type: "Employment", status: "Under Review", risk: 67, pages: 8, date: "2026-05-21", clauses: 22 },
    { id: 3, title: "Data Processing Agreement", client: "HealthData Inc", type: "DPA", status: "Flagged", risk: 88, pages: 34, date: "2026-05-19", clauses: 45 },
    { id: 4, title: "SaaS Subscription Agreement", client: "CloudBase", type: "SaaS", status: "Approved", risk: 18, pages: 12, date: "2026-05-18", clauses: 18 },
    { id: 5, title: "Non-Disclosure Agreement", client: "Stealth Startup", type: "NDA", status: "Pending", risk: 35, pages: 5, date: "2026-05-22", clauses: 9 },
    { id: 6, title: "Real Estate Lease Agreement", client: "PropTech Pvt Ltd", type: "Lease", status: "Under Review", risk: 52, pages: 41, date: "2026-05-17", clauses: 31 },
  ],
  tickets: [
    { id: "TKT-001", subject: "Cannot export contract PDF", user: "Arjun Sharma", priority: "High", status: "Open", date: "2026-05-22" },
    { id: "TKT-002", subject: "Invoice not received for April", user: "Priya Mehta", priority: "Medium", status: "In Progress", date: "2026-05-21" },
    { id: "TKT-003", subject: "AI analysis giving wrong risk scores", user: "Vikram Nair", priority: "High", status: "Open", date: "2026-05-20" },
    { id: "TKT-004", subject: "Request to upgrade to Enterprise plan", user: "Sneha Reddy", priority: "Low", status: "Resolved", date: "2026-05-19" },
  ],
  plans: [
    { name: "Starter", price: 999, active: 234 },
    { name: "Pro", price: 2999, active: 512 },
    { name: "Enterprise", price: 9999, active: 89 },
  ],
  invoices: [
    { id: "INV-2405", user: "Vikram Nair", plan: "Enterprise", amount: 9999, status: "Paid", date: "2026-05-01" },
    { id: "INV-2404", user: "Arjun Sharma", plan: "Enterprise", amount: 9999, status: "Paid", date: "2026-05-01" },
    { id: "INV-2403", user: "Priya Mehta", plan: "Pro", amount: 2999, status: "Paid", date: "2026-05-01" },
    { id: "INV-2402", user: "Sneha Reddy", plan: "Pro", amount: 2999, status: "Pending", date: "2026-05-01" },
    { id: "INV-2401", user: "Rahul Gupta", plan: "Starter", amount: 999, status: "Failed", date: "2026-04-01" },
  ],
  activity: [
    { user: "AS", name: "Arjun S", action: "Uploaded", target: "Software Dev Agreement", time: "2 min ago", color: "#2563eb" },
    { user: "AI", name: "AI", action: "Analyzed", target: "Employment Contract — risk 67%", time: "8 min ago", color: "#7c3aed" },
    { user: "PM", name: "Priya M", action: "Flagged clause in", target: "DPA Agreement", time: "22 min ago", color: "#dc2626" },
    { user: "VN", name: "Vikram N", action: "Approved", target: "SaaS Subscription Agr.", time: "1 hr ago", color: "#16a34a" },
    { user: "SR", name: "Sneha R", action: "Joined workspace", target: "", time: "3 hrs ago", color: "#0891b2" },
  ],
  rev: [312, 389, 428, 510, 487, 632, 589, 701, 654, 798, 832, 921],
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const fmtINR = (n) => "₹" + n.toLocaleString("en-IN");

const pillColors = {
  Active: { bg: "#dcfce7", color: "#15803d" },
  Approved: { bg: "#dcfce7", color: "#15803d" },
  Paid: { bg: "#dcfce7", color: "#15803d" },
  Open: { bg: "#fee2e2", color: "#b91c1c" },
  Flagged: { bg: "#fee2e2", color: "#b91c1c" },
  Failed: { bg: "#fee2e2", color: "#b91c1c" },
  "Under Review": { bg: "#dbeafe", color: "#1d4ed8" },
  "In Progress": { bg: "#fef3c7", color: "#b45309" },
  Pending: { bg: "#fef3c7", color: "#b45309" },
  Suspended: { bg: "#fef3c7", color: "#b45309" },
  Resolved: { bg: "#f4f4f5", color: "#52525b" },
  Inactive: { bg: "#f4f4f5", color: "#52525b" },
  Viewer: { bg: "#f4f4f5", color: "#52525b" },
  Member: { bg: "#f3e8ff", color: "#7e22ce" },
  Admin: { bg: "#dbeafe", color: "#1d4ed8" },
  Enterprise: { bg: "#dbeafe", color: "#1d4ed8" },
  Pro: { bg: "#f3e8ff", color: "#7e22ce" },
  Starter: { bg: "#f4f4f5", color: "#52525b" },
  High: { bg: "#fee2e2", color: "#b91c1c" },
  Medium: { bg: "#fef3c7", color: "#b45309" },
  Low: { bg: "#f4f4f5", color: "#52525b" },
};

function Pill({ label }) {
  const c = pillColors[label] || { bg: "#f4f4f5", color: "#52525b" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 600, background: c.bg, color: c.color }}>
      {label}
    </span>
  );
}

function RiskPill({ value }) {
  const color = value < 40 ? { bg: "#dcfce7", color: "#15803d" } : value < 70 ? { bg: "#fef3c7", color: "#b45309" } : { bg: "#fee2e2", color: "#b91c1c" };
  return <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 600, background: color.bg, color: color.color }}>{value}%</span>;
}

function Toast({ toasts, removeToast }) {
  const icons = { info: "i", success: "✓", error: "✕", warning: "!" };
  const colors = { info: "#1d4ed8", success: "#15803d", error: "#b91c1c", warning: "#b45309" };
  return (
    <div style={{ position: "fixed", bottom: 16, right: 16, display: "flex", flexDirection: "column", gap: 6, zIndex: 999 }}>
      {toasts.map((t) => (
        <div key={t.id} style={{ background: "#fff", border: "1px solid #e4e4e7", borderRadius: 10, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, minWidth: 220, boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <span style={{ width: 18, height: 18, borderRadius: "50%", background: colors[t.type] || colors.info, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{icons[t.type] || "i"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

function Modal({ title, onClose, footer, children }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 200 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", border: "1px solid #d1d1d6", borderRadius: 10, width: "100%", maxWidth: 420 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #e4e4e7", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{title}</span>
          <button onClick={onClose} style={{ width: 24, height: 24, borderRadius: 4, border: "1px solid #e4e4e7", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#a1a1aa" }}>✕</button>
        </div>
        <div style={{ padding: "16px 20px" }}>{children}</div>
        {footer && <div style={{ padding: "12px 20px", borderTop: "1px solid #e4e4e7", display: "flex", justifyContent: "flex-end", gap: 6 }}>{footer}</div>}
      </div>
    </div>
  );
}

const styles = {
  btn: { display: "inline-flex", alignItems: "center", gap: 5, padding: "0 14px", height: 32, borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: "pointer", border: "none", fontFamily: "inherit", transition: "all 0.15s" },
  btnAccent: { background: "#e8380d", color: "#fff" },
  btnGhost: { background: "transparent", color: "#52525b", border: "1px solid #e4e4e7" },
  btnSm: { height: 26, padding: "0 10px", fontSize: 11 },
  formInput: { width: "100%", height: 32, background: "#fff", border: "1px solid #e4e4e7", borderRadius: 6, padding: "0 10px", fontSize: 12, color: "#111112", fontFamily: "inherit", outline: "none", boxSizing: "border-box" },
  formSelect: { width: "100%", height: 32, background: "#fff", border: "1px solid #e4e4e7", borderRadius: 6, padding: "0 10px", fontSize: 12, color: "#111112", fontFamily: "inherit", outline: "none", boxSizing: "border-box" },
  card: { background: "#fff", border: "1px solid #e4e4e7", borderRadius: 10, padding: 20 },
  metric: { background: "#fff", border: "1px solid #e4e4e7", borderRadius: 10, padding: "14px 16px" },
  tblWrap: { background: "#fff", border: "1px solid #e4e4e7", borderRadius: 10, overflow: "hidden" },
  sectionTitle: { fontSize: 11, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 10 },
};

function Btn({ accent, sm, onClick, children, style = {} }) {
  return (
    <button onClick={onClick} style={{ ...styles.btn, ...(accent ? styles.btnAccent : styles.btnGhost), ...(sm ? styles.btnSm : {}), ...style }}>
      {children}
    </button>
  );
}

function FormGroup({ label, children }) {
  return <div style={{ marginBottom: 12 }}><label style={{ display: "block", fontSize: 11, fontWeight: 500, color: "#52525b", marginBottom: 4 }}>{label}</label>{children}</div>;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ showToast }) {
  const maxR = Math.max(...DB.rev);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div><div style={{ fontSize: 15, fontWeight: 600 }}>Overview</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>Welcome back, Kavya. Here's your platform at a glance.</div></div>
        <Btn sm onClick={() => showToast("Report exported", "info")}>Export</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        {[{ label: "Users", value: "835", change: "+12.4% this month" }, { label: "Subscriptions", value: "601", change: "+8.1% this month" }, { label: "AI Requests", value: "53.2K", change: "+11.3% this month" }, { label: "Revenue", value: "₹9.21L", change: "+10.7% this month" }].map((m) => (
          <div key={m.label} style={styles.metric}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.5px", marginBottom: 2 }}>{m.value}</div>
            <div style={{ fontSize: 11, color: "#16a34a" }}>{m.change}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12, marginBottom: 12 }}>
        <div style={styles.card}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={styles.sectionTitle}>Revenue — 2025–26</div>
            <Pill label="Approved" />
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 80, paddingTop: 8 }}>
            {DB.rev.map((v, i) => {
              const h = Math.round((v / maxR) * 70);
              return <div key={i} style={{ borderRadius: "2px 2px 0 0", flex: 1, minHeight: 2, height: h, background: i === 11 ? "#e8380d" : "#f3e4e1", cursor: "pointer" }} title={`${DB.months[i]}: ${fmtINR(v * 100)}`} />;
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            {DB.months.map((m) => <span key={m} style={{ fontSize: 9, color: "#a1a1aa" }}>{m[0]}</span>)}
          </div>
        </div>
        <div style={styles.card}>
          <div style={styles.sectionTitle}>System Status</div>
          {[{ n: "API Server", v: 99.9, ok: true }, { n: "AI Engine", v: 98.2, ok: true }, { n: "Database", v: 99.7, ok: true }, { n: "Storage", v: 72, ok: false }, { n: "Email", v: 99.1, ok: true }].map((s) => (
            <div key={s.n} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: s.ok ? "#16a34a" : "#d97706" }} />
                  <span style={{ fontSize: 12 }}>{s.n}</span>
                </div>
                <span style={{ fontSize: 11, color: "#a1a1aa" }}>{s.v}%</span>
              </div>
              <div style={{ height: 3, background: "#eaeaec", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${s.v}%`, background: s.ok ? "#16a34a" : "#d97706", borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 12 }}>
        <div style={styles.card}>
          <div style={styles.sectionTitle}>Live Activity</div>
          {DB.activity.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: i < DB.activity.length - 1 ? "1px solid #f2f2f4" : "none" }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: a.color + "18", color: a.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 600, flexShrink: 0 }}>{a.user}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12 }}><span style={{ fontWeight: 500 }}>{a.name}</span> <span style={{ color: "#52525b" }}>{a.action}</span> {a.target && <span style={{ color: "#111112" }}>{a.target}</span>}</div>
                <div style={{ fontSize: 10, color: "#a1a1aa" }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ ...styles.tblWrap }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderBottom: "1px solid #e4e4e7" }}>
            <div style={styles.sectionTitle}>Recent Contracts</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr>{["Contract", "Status", "Risk"].map((h) => <th key={h} style={{ padding: "8px 14px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #e4e4e7", background: "#f2f2f4" }}>{h}</th>)}</tr></thead>
            <tbody>
              {DB.contracts.slice(0, 5).map((c) => (
                <tr key={c.id} style={{ borderBottom: "1px solid #f2f2f4" }}>
                  <td style={{ padding: "10px 14px" }}><div style={{ fontWeight: 500, fontSize: 12, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</div><div style={{ fontSize: 10, color: "#a1a1aa" }}>{c.client}</div></td>
                  <td style={{ padding: "10px 14px" }}><Pill label={c.status} /></td>
                  <td style={{ padding: "10px 14px" }}><RiskPill value={c.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── USERS ────────────────────────────────────────────────────────────────────
function Users({ showToast }) {
  const [users, setUsers] = useState([...DB.users]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const filtered = users.filter((u) => !search || (u.name + u.email).toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => { setForm({ name: "", email: "", role: "Member", plan: "Pro" }); setModal("add"); };
  const openEdit = (u) => { setForm({ ...u }); setModal(u.id); };
  const closeModal = () => setModal(null);

  const saveUser = () => {
    if (!form.name || !form.email) { showToast("Fill all fields", "info"); return; }
    if (modal === "add") {
      setUsers([...users, { id: Date.now(), ...form, status: "Active", joined: new Date().toISOString().split("T")[0], contracts: 0, avatar: form.name.split(" ").map((w) => w[0]).join(""), color: "#2563eb" }]);
    } else {
      setUsers(users.map((u) => u.id === modal ? { ...u, ...form } : u));
    }
    closeModal(); showToast("Saved", "info");
  };

  const toggleBan = (id) => {
    setUsers(users.map((u) => u.id === id ? { ...u, status: u.status === "Suspended" ? "Active" : "Suspended" } : u));
    showToast("User status updated", "info");
  };

  const deleteUser = (id) => {
    if (window.confirm("Delete this user?")) { setUsers(users.filter((u) => u.id !== id)); showToast("User deleted", "info"); }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div><div style={{ fontSize: 15, fontWeight: 600 }}>Users</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>{users.length} total users</div></div>
        <Btn accent sm onClick={openAdd}>+ Add User</Btn>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, height: 30, background: "#fff", border: "1px solid #e4e4e7", borderRadius: 6, padding: "0 10px", flex: 1, maxWidth: 280 }}>
          <span style={{ fontSize: 12, color: "#a1a1aa" }}>🔍</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." style={{ background: "none", border: "none", outline: "none", fontSize: 12, color: "#111112", fontFamily: "inherit", flex: 1 }} />
        </div>
        <Btn sm onClick={() => showToast("Filter panel coming soon", "info")}>Filter</Btn>
      </div>
      <div style={styles.tblWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["User", "Role", "Plan", "Contracts", "Status", "Joined", ""].map((h) => <th key={h} style={{ padding: "8px 14px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #e4e4e7", background: "#f2f2f4", whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} style={{ borderBottom: "1px solid #f2f2f4" }}>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: u.color + "18", color: u.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 600, flexShrink: 0 }}>{u.avatar}</div>
                    <div><div style={{ fontWeight: 500, fontSize: 12 }}>{u.name}</div><div style={{ fontSize: 10, color: "#a1a1aa" }}>{u.email}</div></div>
                  </div>
                </td>
                <td style={{ padding: "10px 14px" }}><Pill label={u.role} /></td>
                <td style={{ padding: "10px 14px" }}><Pill label={u.plan} /></td>
                <td style={{ padding: "10px 14px", color: "#52525b", fontWeight: 500 }}>{u.contracts}</td>
                <td style={{ padding: "10px 14px" }}><Pill label={u.status} /></td>
                <td style={{ padding: "10px 14px", color: "#a1a1aa", fontSize: 11 }}>{u.joined}</td>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn sm onClick={() => openEdit(u)}>Edit</Btn>
                    <Btn sm onClick={() => toggleBan(u.id)} style={{ color: u.status === "Suspended" ? "#16a34a" : "#d97706" }}>{u.status === "Suspended" ? "Unsuspend" : "Suspend"}</Btn>
                    <Btn sm onClick={() => deleteUser(u.id)} style={{ color: "#dc2626" }}>Delete</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#a1a1aa", fontSize: 12 }}>No users found for "{search}"</div>}
      </div>
      {modal && (
        <Modal title={modal === "add" ? "Add New User" : "Edit User"} onClose={closeModal} footer={<><Btn sm onClick={closeModal}>Cancel</Btn><Btn accent sm onClick={saveUser}>{modal === "add" ? "Add User" : "Save Changes"}</Btn></>}>
          <FormGroup label="Full Name"><input className="form-input" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" style={styles.formInput} /></FormGroup>
          <FormGroup label="Email"><input type="email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@company.com" style={styles.formInput} /></FormGroup>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <FormGroup label="Role"><select value={form.role || "Member"} onChange={(e) => setForm({ ...form, role: e.target.value })} style={styles.formSelect}><option>Admin</option><option>Member</option><option>Viewer</option></select></FormGroup>
            <FormGroup label="Plan"><select value={form.plan || "Pro"} onChange={(e) => setForm({ ...form, plan: e.target.value })} style={styles.formSelect}><option>Starter</option><option>Pro</option><option>Enterprise</option></select></FormGroup>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── CONTRACTS ────────────────────────────────────────────────────────────────
function Contracts({ showToast }) {
  const [contracts, setContracts] = useState([...DB.contracts]);
  const [modal, setModal] = useState(null);
  const [uploadForm, setUploadForm] = useState({ client: "" });

  const closeModal = () => setModal(null);

  const doUpload = () => {
    if (!uploadForm.client) { showToast("Enter client name", "info"); return; }
    setContracts([{ id: Date.now(), title: "New Contract — " + uploadForm.client, client: uploadForm.client, type: "Service", status: "Pending", risk: Math.floor(Math.random() * 70 + 15), pages: Math.floor(Math.random() * 30 + 5), date: new Date().toISOString().split("T")[0], clauses: Math.floor(Math.random() * 20 + 5) }, ...contracts]);
    closeModal(); showToast("Uploaded! AI analyzing...", "info");
  };

  const approveContract = (id) => {
    setContracts(contracts.map((c) => c.id === id ? { ...c, status: "Approved" } : c));
    closeModal(); showToast("Contract approved!", "info");
  };

  const viewedContract = modal && modal !== "upload" ? contracts.find((c) => c.id === modal) : null;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div><div style={{ fontSize: 15, fontWeight: 600 }}>Contracts</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>AI-powered contract analysis and management</div></div>
        <Btn accent sm onClick={() => setModal("upload")}>↑ Upload Contract</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        {[{ label: "Total", value: contracts.length, color: "#111112" }, { label: "Approved", value: contracts.filter((c) => c.status === "Approved").length, color: "#16a34a" }, { label: "Under Review", value: contracts.filter((c) => c.status === "Under Review").length, color: "#2563eb" }, { label: "Flagged", value: contracts.filter((c) => c.status === "Flagged").length, color: "#dc2626" }].map((m) => (
          <div key={m.label} style={styles.metric}><div style={{ fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6 }}>{m.label}</div><div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.5px", color: m.color }}>{m.value}</div></div>
        ))}
      </div>
      <div style={styles.tblWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["Contract", "Client", "Type", "Status", "Risk", "Clauses", "Date", ""].map((h) => <th key={h} style={{ padding: "8px 14px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #e4e4e7", background: "#f2f2f4", whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
          <tbody>
            {contracts.map((c) => (
              <tr key={c.id} style={{ borderBottom: "1px solid #f2f2f4" }}>
                <td style={{ padding: "10px 14px" }}><div style={{ fontWeight: 500, fontSize: 12, maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</div><div style={{ fontSize: 10, color: "#a1a1aa" }}>{c.pages} pages</div></td>
                <td style={{ padding: "10px 14px", fontSize: 11, color: "#52525b" }}>{c.client}</td>
                <td style={{ padding: "10px 14px" }}><Pill label={c.type} /></td>
                <td style={{ padding: "10px 14px" }}><Pill label={c.status} /></td>
                <td style={{ padding: "10px 14px" }}><RiskPill value={c.risk} /></td>
                <td style={{ padding: "10px 14px", color: "#52525b" }}>{c.clauses}</td>
                <td style={{ padding: "10px 14px", fontSize: 11, color: "#a1a1aa" }}>{c.date}</td>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn sm onClick={() => setModal(c.id)}>View</Btn>
                    <Btn sm onClick={() => showToast("AI re-analyzing...", "info")}>Analyze</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal === "upload" && (
        <Modal title="Upload Contract" onClose={closeModal} footer={<><Btn sm onClick={closeModal}>Cancel</Btn><Btn accent sm onClick={doUpload}>Upload & Analyze</Btn></>}>
          <div onClick={() => showToast("File picker opened", "info")} style={{ border: "1.5px dashed #d1d1d6", borderRadius: 10, padding: 28, textAlign: "center", marginBottom: 12, cursor: "pointer" }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>↑</div>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 2 }}>Drop files here or click to browse</div>
            <div style={{ fontSize: 11, color: "#a1a1aa" }}>PDF, DOCX — up to 50MB</div>
          </div>
          <FormGroup label="Client Name"><input value={uploadForm.client} onChange={(e) => setUploadForm({ client: e.target.value })} placeholder="e.g. TechCorp Ltd" style={styles.formInput} /></FormGroup>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <FormGroup label="Type"><select style={styles.formSelect}><option>Service Agreement</option><option>NDA</option><option>Employment</option><option>DPA</option><option>Lease</option></select></FormGroup>
            <FormGroup label="Assign To"><select style={styles.formSelect}><option>Arjun S</option><option>Priya M</option><option>Vikram N</option></select></FormGroup>
          </div>
        </Modal>
      )}
      {viewedContract && (
        <Modal title={viewedContract.title} onClose={closeModal} footer={<><Btn sm onClick={() => showToast("Downloaded", "info")}>Download PDF</Btn><Btn sm onClick={closeModal}>Close</Btn><Btn accent sm onClick={() => approveContract(viewedContract.id)}>Approve</Btn></>}>
          {viewedContract.risk >= 70 && <div style={{ background: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 16px", fontSize: 12, marginBottom: 12 }}>⚠ High risk detected — immediate legal review required.</div>}
          {viewedContract.status === "Flagged" && <div style={{ background: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 16px", fontSize: 12, marginBottom: 12 }}>This contract has been flagged for review.</div>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
            {[{ label: "Status", node: <Pill label={viewedContract.status} /> }, { label: "Risk Score", node: <RiskPill value={viewedContract.risk} /> }, { label: "Pages", node: <span style={{ fontWeight: 500 }}>{viewedContract.pages}</span> }, { label: "Clauses", node: <span style={{ fontWeight: 500 }}>{viewedContract.clauses}</span> }].map((item) => (
              <div key={item.label} style={{ ...styles.card, padding: 12 }}><div style={{ fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6 }}>{item.label}</div>{item.node}</div>
            ))}
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 8 }}>AI Risk Analysis</div>
          <div style={{ height: 6, background: "#eaeaec", borderRadius: 3, overflow: "hidden", marginBottom: 6 }}>
            <div style={{ height: "100%", width: `${viewedContract.risk}%`, background: viewedContract.risk < 40 ? "#16a34a" : viewedContract.risk < 70 ? "#d97706" : "#dc2626", borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 11, color: "#a1a1aa" }}>{viewedContract.risk < 40 ? "Low risk — Contract appears standard." : viewedContract.risk < 70 ? "Medium risk — Some clauses need review." : "High risk — Multiple problematic clauses detected."}</div>
        </Modal>
      )}
    </div>
  );
}

// ─── ANALYTICS ────────────────────────────────────────────────────────────────
function Analytics({ showToast }) {
  const maxR = Math.max(...DB.rev);
  const total = 234 + 512 + 89;
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div><div style={{ fontSize: 15, fontWeight: 600 }}>Analytics</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>Platform performance insights</div></div>
        <Btn sm onClick={() => showToast("Report exported", "info")}>Export Report</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        {[{ label: "Annual Revenue", value: "₹63.5L", change: "+38% YoY" }, { label: "User Growth", value: "+338%", change: "Since Jan 2025" }, { label: "AI Requests", value: "356K", change: "+29% YoY" }, { label: "Avg Rev / User", value: "₹7,600", change: "+4.2%" }].map((m) => (
          <div key={m.label} style={styles.metric}><div style={{ fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6 }}>{m.label}</div><div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.5px" }}>{m.value}</div><div style={{ fontSize: 11, color: "#16a34a" }}>{m.change}</div></div>
        ))}
      </div>
      <div style={{ ...styles.card, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={styles.sectionTitle}>Monthly Revenue — Full Year</div>
          <span style={{ fontSize: 10, fontWeight: 600, background: "#dcfce7", color: "#15803d", padding: "2px 8px", borderRadius: 20 }}>Peak ₹9.21L in Dec</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 100, paddingTop: 8 }}>
          {DB.rev.map((v, i) => {
            const h = Math.round((v / maxR) * 88);
            return <div key={i} style={{ borderRadius: "2px 2px 0 0", flex: 1, minHeight: 2, height: h, background: i >= 9 ? "#e8380d" : "#fad5ce" }} title={`${DB.months[i]}: ${fmtINR(v * 100)}`} />;
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          {DB.months.map((m) => <span key={m} style={{ fontSize: 9, color: "#a1a1aa" }}>{m.slice(0, 3)}</span>)}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={styles.card}>
          <div style={styles.sectionTitle}>Subscription Mix</div>
          {DB.plans.map((p) => {
            const pct = Math.round((p.active / total) * 100);
            const bg = p.name === "Enterprise" ? "#e8380d" : p.name === "Pro" ? "#7c3aed" : "#0891b2";
            return (
              <div key={p.name} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontSize: 11, color: "#a1a1aa" }}>{p.active} users · {pct}%</span>
                </div>
                <div style={{ height: 5, background: "#eaeaec", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: bg, borderRadius: 3 }} />
                </div>
              </div>
            );
          })}
        </div>
        <div style={styles.card}>
          <div style={styles.sectionTitle}>Contract Activity</div>
          {[{ l: "Contracts uploaded", v: 847 }, { l: "AI analyses run", v: 812 }, { l: "Contracts approved", v: 603 }, { l: "Contracts flagged", v: 94 }, { l: "Avg risk score", v: "43%" }].map((r) => (
            <div key={r.l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #f2f2f4" }}>
              <span style={{ fontSize: 12, color: "#52525b" }}>{r.l}</span>
              <span style={{ fontSize: 12, fontWeight: 600 }}>{r.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TEAM ─────────────────────────────────────────────────────────────────────
function Team({ showToast }) {
  const [modal, setModal] = useState(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const members = [
    { name: "Arjun Sharma", email: "arjun@lexcorp.com", role: "Admin", active: "2 min ago", color: "#2563eb" },
    { name: "Priya Mehta", email: "priya@techlaw.in", role: "Member", active: "1 hr ago", color: "#7c3aed" },
    { name: "Sneha Reddy", email: "sneha@legalai.co", role: "Member", active: "3 hrs ago", color: "#0891b2" },
    { name: "Rahul Gupta", email: "rahul@startuplegal.io", role: "Viewer", active: "1 day ago", color: "#16a34a" },
  ];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div><div style={{ fontSize: 15, fontWeight: 600 }}>Team</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>Manage workspace members and permissions</div></div>
        <Btn accent sm onClick={() => setModal("invite")}>Invite Member</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        {[{ role: "Admin", desc: "Full access except billing", count: 2 }, { role: "Member", desc: "Upload and review contracts", count: 3 }].map((r) => (
          <div key={r.role} style={styles.card}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <div style={{ width: 22, height: 22, borderRadius: 4, background: "#eaeaec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "#52525b" }}>{r.role[0]}</div>
              <span style={{ fontWeight: 500, fontSize: 12 }}>{r.role}</span>
              <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 600, background: "#f4f4f5", color: "#52525b", padding: "2px 8px", borderRadius: 20 }}>{r.count}</span>
            </div>
            <div style={{ fontSize: 11, color: "#a1a1aa" }}>{r.desc}</div>
          </div>
        ))}
      </div>
      <div style={styles.tblWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["Member", "Role", "Last Active", "Change Role", ""].map((h) => <th key={h} style={{ padding: "8px 14px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #e4e4e7", background: "#f2f2f4" }}>{h}</th>)}</tr></thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.name} style={{ borderBottom: "1px solid #f2f2f4" }}>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: m.color + "18", color: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 600 }}>{m.name.split(" ").map((w) => w[0]).join("")}</div>
                    <div><div style={{ fontWeight: 500, fontSize: 12 }}>{m.name}</div><div style={{ fontSize: 10, color: "#a1a1aa" }}>{m.email}</div></div>
                  </div>
                </td>
                <td style={{ padding: "10px 14px" }}><Pill label={m.role} /></td>
                <td style={{ padding: "10px 14px", fontSize: 11, color: "#a1a1aa" }}>{m.active}</td>
                <td style={{ padding: "10px 14px" }}><select defaultValue={m.role} onChange={(e) => showToast("Role updated to " + e.target.value, "info")} style={{ ...styles.formSelect, width: 120, height: 26, fontSize: 11 }}><option>Admin</option><option>Member</option><option>Viewer</option></select></td>
                <td style={{ padding: "10px 14px" }}><Btn sm onClick={() => showToast("Member removed", "info")} style={{ color: "#dc2626" }}>Remove</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal === "invite" && (
        <Modal title="Invite Team Member" onClose={() => setModal(null)} footer={<><Btn sm onClick={() => setModal(null)}>Cancel</Btn><Btn accent sm onClick={() => { if (!inviteEmail) { showToast("Enter email", "info"); return; } setModal(null); showToast("Invite sent to " + inviteEmail, "info"); }}>Send Invite</Btn></>}>
          <FormGroup label="Email Address"><input value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="colleague@company.com" style={styles.formInput} /></FormGroup>
          <FormGroup label="Role"><select style={styles.formSelect}><option>Member</option><option>Admin</option><option>Viewer</option></select></FormGroup>
          <div style={{ background: "#eff6ff", color: "#1e40af", border: "1px solid #bfdbfe", borderRadius: 10, padding: "12px 16px", fontSize: 12 }}>ℹ Invite link expires in 7 days</div>
        </Modal>
      )}
    </div>
  );
}

// ─── BILLING ──────────────────────────────────────────────────────────────────
function Billing({ showToast }) {
  return (
    <div>
      <div style={{ marginBottom: 20 }}><div style={{ fontSize: 15, fontWeight: 600 }}>Billing</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>Plans, invoices, and payment history</div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 }}>
        {DB.plans.map((p) => (
          <div key={p.name} style={{ ...styles.card, border: p.name === "Pro" ? "1.5px solid #e8380d" : "1px solid #e4e4e7" }}>
            {p.name === "Pro" && <div style={{ fontSize: 9, fontWeight: 600, background: "#fee2e2", color: "#b91c1c", padding: "2px 8px", borderRadius: 20, display: "inline-block", marginBottom: 8 }}>Most Popular</div>}
            <div style={{ fontWeight: 600, marginBottom: 2 }}>{p.name}</div>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px", marginBottom: 6 }}>{fmtINR(p.price)}<span style={{ fontSize: 11, fontWeight: 400, color: "#a1a1aa" }}>/mo</span></div>
            <div style={{ fontSize: 11, color: "#a1a1aa", marginBottom: 10 }}>{p.active} active subscribers</div>
            <Btn sm onClick={() => showToast("Plan editor opened", "info")} style={{ width: "100%", justifyContent: "center" }}>Edit Plan</Btn>
          </div>
        ))}
      </div>
      <div style={styles.tblWrap}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderBottom: "1px solid #e4e4e7" }}>
          <div style={{ fontSize: 12, fontWeight: 600 }}>Recent Invoices</div>
          <Btn sm onClick={() => showToast("Exporting...", "info")}>Export CSV</Btn>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["Invoice", "User", "Plan", "Amount", "Status", "Date", ""].map((h) => <th key={h} style={{ padding: "8px 14px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #e4e4e7", background: "#f2f2f4" }}>{h}</th>)}</tr></thead>
          <tbody>
            {DB.invoices.map((inv) => (
              <tr key={inv.id} style={{ borderBottom: "1px solid #f2f2f4" }}>
                <td style={{ padding: "10px 14px", fontFamily: "monospace", fontSize: 11, color: "#52525b" }}>{inv.id}</td>
                <td style={{ padding: "10px 14px", fontSize: 12 }}>{inv.user}</td>
                <td style={{ padding: "10px 14px" }}><Pill label={inv.plan} /></td>
                <td style={{ padding: "10px 14px", fontWeight: 600, fontSize: 12 }}>{fmtINR(inv.amount)}</td>
                <td style={{ padding: "10px 14px" }}><Pill label={inv.status} /></td>
                <td style={{ padding: "10px 14px", fontSize: 11, color: "#a1a1aa" }}>{inv.date}</td>
                <td style={{ padding: "10px 14px" }}><Btn sm onClick={() => showToast("Invoice downloaded", "info")}>PDF</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── SUPPORT ──────────────────────────────────────────────────────────────────
function Support({ showToast }) {
  const [tickets, setTickets] = useState([...DB.tickets]);
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Open", "In Progress", "Resolved"];
  const filtered = tickets.filter((t) => activeTab === "All" || t.status === activeTab);

  const resolveTicket = (id) => {
    setTickets(tickets.map((t) => t.id === id ? { ...t, status: "Resolved" } : t));
    showToast("Ticket resolved", "info");
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div><div style={{ fontSize: 15, fontWeight: 600 }}>Support</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>Manage tickets and user issues</div></div>
        <Btn accent sm onClick={() => showToast("New ticket form coming soon", "info")}>New Ticket</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        {[{ label: "Open", value: tickets.filter((t) => t.status === "Open").length, color: "#dc2626" }, { label: "In Progress", value: tickets.filter((t) => t.status === "In Progress").length, color: "#d97706" }, { label: "Resolved", value: tickets.filter((t) => t.status === "Resolved").length, color: "#16a34a" }, { label: "Avg Resolution", value: "4.2h", color: "#111112" }].map((m) => (
          <div key={m.label} style={styles.metric}><div style={{ fontSize: 10, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6 }}>{m.label}</div><div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.5px", color: m.color }}>{m.value}</div></div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #e4e4e7", marginBottom: 16 }}>
        {tabs.map((t) => <div key={t} onClick={() => setActiveTab(t)} style={{ padding: "8px 14px", fontSize: 12, fontWeight: 500, color: activeTab === t ? "#111112" : "#a1a1aa", cursor: "pointer", borderBottom: activeTab === t ? "2px solid #111112" : "2px solid transparent", marginBottom: -1, transition: "all 0.15s" }}>{t}</div>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((t) => (
          <div key={t.id} style={{ ...styles.card, padding: "14px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, fontFamily: "monospace", color: "#e8380d" }}>{t.id}</span>
                  <Pill label={t.priority} />
                </div>
                <div style={{ fontWeight: 500, fontSize: 12, marginBottom: 2 }}>{t.subject}</div>
                <div style={{ fontSize: 11, color: "#a1a1aa" }}>{t.user} · {t.date}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Pill label={t.status} />
                {t.status !== "Resolved" && <Btn accent sm onClick={() => resolveTicket(t.id)}>Resolve</Btn>}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 32, color: "#a1a1aa", fontSize: 12 }}>No tickets here</div>}
      </div>
    </div>
  );
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
function Settings({ showToast }) {
  const [activeTab, setActiveTab] = useState("General");
  const [threshold, setThreshold] = useState(40);
  const tabs = ["General", "Security", "API Keys", "AI Model", "SMTP"];

  const panels = {
    General: (
      <div>
        <div style={styles.sectionTitle}>General</div>
        <FormGroup label="Workspace Name"><input defaultValue="DueDraft AI" style={styles.formInput} /></FormGroup>
        <FormGroup label="Admin Email"><input type="email" defaultValue="admin@duedraft.ai" style={styles.formInput} /></FormGroup>
        <FormGroup label="Timezone"><select style={styles.formSelect}><option>Asia/Kolkata (IST)</option><option>UTC</option></select></FormGroup>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f2f2f4", marginBottom: 16 }}>
          <div><div style={{ fontSize: 12, fontWeight: 500 }}>Maintenance Mode</div><div style={{ fontSize: 11, color: "#a1a1aa" }}>Block non-admin access</div></div>
          <Toggle onToggle={() => showToast("Maintenance mode toggled", "info")} />
        </div>
        <Btn accent sm onClick={() => showToast("Settings saved", "info")}>Save Changes</Btn>
      </div>
    ),
    Security: (
      <div>
        <div style={styles.sectionTitle}>Security</div>
        {[{ label: "Two-Factor Authentication", desc: "Require 2FA for all admins", on: true }, { label: "IP Whitelist", desc: "Restrict access by IP address", on: false }].map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f2f2f4", marginBottom: 8 }}>
            <div><div style={{ fontSize: 12, fontWeight: 500 }}>{s.label}</div><div style={{ fontSize: 11, color: "#a1a1aa" }}>{s.desc}</div></div>
            <Toggle defaultOn={s.on} />
          </div>
        ))}
        <FormGroup label="Session Timeout"><select style={styles.formSelect}><option>30 min</option><option>1 hour</option><option>4 hours</option></select></FormGroup>
        <Btn accent sm onClick={() => showToast("Security settings saved", "info")}>Save Changes</Btn>
      </div>
    ),
    "API Keys": (
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={styles.sectionTitle}>API Keys</div>
          <Btn accent sm onClick={() => showToast("New API key generated", "info")}>Generate Key</Btn>
        </div>
        {[{ name: "Production", key: "sk-dd-prod-••••••••-8f3a", last: "2 min ago" }, { name: "Development", key: "sk-dd-dev-••••••••-2c91", last: "5 days ago" }].map((k) => (
          <div key={k.name} style={{ ...styles.card, background: "#f2f2f4", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 500 }}>{k.name}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn sm onClick={() => showToast("Copied!", "info")}>Copy</Btn>
                <Btn sm onClick={() => showToast("Key revoked", "info")} style={{ color: "#dc2626" }}>Revoke</Btn>
              </div>
            </div>
            <div style={{ fontFamily: "monospace", fontSize: 11, color: "#52525b", marginBottom: 4 }}>{k.key}</div>
            <div style={{ fontSize: 10, color: "#a1a1aa" }}>Last used {k.last}</div>
          </div>
        ))}
      </div>
    ),
    "AI Model": (
      <div>
        <div style={styles.sectionTitle}>AI Model</div>
        <FormGroup label="Provider"><select style={styles.formSelect}><option>Anthropic Claude</option><option>OpenAI GPT-4</option></select></FormGroup>
        <FormGroup label="Model"><select style={styles.formSelect}><option>claude-opus-4-6</option><option>claude-sonnet-4-6</option></select></FormGroup>
        <FormGroup label="Risk Threshold (%)">
          <input type="range" min={0} max={100} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} style={{ width: "100%" }} />
          <div style={{ fontSize: 11, color: "#a1a1aa", marginTop: 4 }}>Flag contracts above: <span style={{ fontWeight: 600 }}>{threshold}%</span></div>
        </FormGroup>
        <FormGroup label="Anthropic API Key"><input type="password" defaultValue="sk-ant-••••••••" style={styles.formInput} /></FormGroup>
        <Btn accent sm onClick={() => showToast("AI settings saved", "info")}>Save Changes</Btn>
      </div>
    ),
    SMTP: (
      <div>
        <div style={styles.sectionTitle}>SMTP</div>
        <FormGroup label="SMTP Host"><input defaultValue="smtp.gmail.com" style={styles.formInput} /></FormGroup>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <FormGroup label="Port"><input defaultValue="587" style={styles.formInput} /></FormGroup>
          <FormGroup label="Security"><select style={styles.formSelect}><option>TLS</option><option>SSL</option></select></FormGroup>
        </div>
        <FormGroup label="Username"><input defaultValue="noreply@duedraft.ai" style={styles.formInput} /></FormGroup>
        <FormGroup label="Password"><input type="password" defaultValue="••••••••••" style={styles.formInput} /></FormGroup>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn sm onClick={() => showToast("Test email sent!", "info")}>Send Test</Btn>
          <Btn accent sm onClick={() => showToast("SMTP saved", "info")}>Save</Btn>
        </div>
      </div>
    ),
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}><div style={{ fontSize: 15, fontWeight: 600 }}>Settings</div><div style={{ fontSize: 12, color: "#a1a1aa" }}>Configure your workspace</div></div>
      <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 12 }}>
        <div style={{ ...styles.card, padding: 6, height: "fit-content" }}>
          {tabs.map((t) => (
            <div key={t} onClick={() => setActiveTab(t)} style={{ padding: "7px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, color: activeTab === t ? "#111112" : "#52525b", background: activeTab === t ? "#f2f2f4" : "transparent", fontWeight: activeTab === t ? 500 : 400, transition: "all 0.1s" }}>{t}</div>
          ))}
        </div>
        <div style={styles.card}>{panels[activeTab]}</div>
      </div>
    </div>
  );
}

function Toggle({ defaultOn = false, onToggle }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button onClick={() => { setOn(!on); onToggle && onToggle(!on); }} style={{ width: 34, height: 18, borderRadius: 20, cursor: "pointer", position: "relative", background: on ? "#e8380d" : "#d1d1d6", border: "none", outline: "none", flexShrink: 0, transition: "background 0.2s" }}>
      <span style={{ position: "absolute", top: 2, left: on ? 18 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff", transition: "left 0.2s" }} />
    </button>
  );
}

// ─── SIDEBAR NAV ──────────────────────────────────────────────────────────────
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
  { id: "users", label: "Users", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  { id: "contracts", label: "Contracts", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> },
  { id: "analytics", label: "Analytics", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> },
  { id: "team", label: "Team", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { id: "billing", label: "Billing", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> },
  { id: "support", label: "Support", icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
];

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [toasts, setToasts] = useState([]);

  const showToast = (msg, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  const pageNames = { dashboard: "Dashboard", users: "Users", contracts: "Contracts", analytics: "Analytics", team: "Team", billing: "Billing", support: "Support", settings: "Settings" };

  const pageComponents = {
    dashboard: <Dashboard showToast={showToast} />,
    users: <Users showToast={showToast} />,
    contracts: <Contracts showToast={showToast} />,
    analytics: <Analytics showToast={showToast} />,
    team: <Team showToast={showToast} />,
    billing: <Billing showToast={showToast} />,
    support: <Support showToast={showToast} />,
    settings: <Settings showToast={showToast} />,
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "-apple-system,BlinkMacSystemFont,'Inter','Segoe UI',sans-serif", fontSize: 13, lineHeight: 1.5, background: "#f7f7f8", color: "#111112", WebkitFontSmoothing: "antialiased" }}>
      {/* SIDEBAR */}
      <div style={{ width: 52, background: "#fff", borderRight: "1px solid #e4e4e7", display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, zIndex: 10 }}>
        <div style={{ width: "100%", height: 48, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid #e4e4e7" }}>
          <div style={{ width: 26, height: 26, background: "#e8380d", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>D</div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 0", gap: 2, width: "100%" }}>
          {navItems.map((item) => (
            <div key={item.id} onClick={() => setPage(item.id)} title={item.label} style={{ width: 36, height: 36, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: page === item.id ? "#111112" : "#a1a1aa", background: page === item.id ? "#f2f2f4" : "transparent", position: "relative", transition: "all 0.15s" }}>
              {item.icon}
            </div>
          ))}
        </div>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 0", gap: 2, borderTop: "1px solid #e4e4e7" }}>
          <div onClick={() => setPage("settings")} title="Settings" style={{ width: 36, height: 36, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: page === "settings" ? "#111112" : "#a1a1aa", background: page === "settings" ? "#f2f2f4" : "transparent" }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </div>
          <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#e8380d", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, cursor: "pointer" }}>KK</div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        {/* TOPBAR */}
        <div style={{ height: 48, background: "#fff", borderBottom: "1px solid #e4e4e7", display: "flex", alignItems: "center", padding: "0 20px", gap: 12, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#a1a1aa" }}>
            <span>DueDraft AI</span>
            <span style={{ color: "#d1d1d6" }}>›</span>
            <span style={{ color: "#111112", fontWeight: 500 }}>{pageNames[page]}</span>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <div onClick={() => showToast("3 new notifications", "info")} style={{ width: 28, height: 28, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#a1a1aa", position: "relative" }}>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <div style={{ position: "absolute", top: 3, right: 3, width: 6, height: 6, background: "#e8380d", borderRadius: "50%", border: "1.5px solid #fff" }} />
            </div>
            <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#e8380d", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, cursor: "pointer" }}>KK</div>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
          {pageComponents[page]}
        </div>
      </div>

      <Toast toasts={toasts} />
    </div>
  );
}
