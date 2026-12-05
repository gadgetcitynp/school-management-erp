import { BookOpen, CalendarDays, GraduationCap, IndianRupee, Users } from "lucide-react";

const modules = [
  { title: "Students", detail: "Admissions, profiles and guardians", icon: Users },
  { title: "Attendance", detail: "Daily attendance and reports", icon: CalendarDays },
  { title: "Academics", detail: "Classes, subjects and lessons", icon: BookOpen },
  { title: "Examinations", detail: "Marksheets, grading and results", icon: GraduationCap },
  { title: "Fee Management", detail: "Invoices, collections and dues", icon: IndianRupee }
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">S</span><span>School<span className="brand-light">ERP</span></span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#">Overview</a>
        <a className="nav-item" href="#modules">Modules</a>
        <a className="nav-item" href="#setup">Setup & Configuration</a>
        <div className="sidebar-bottom"><span className="status-dot" /> Initial setup</div>
      </aside>
      <section className="content">
        <header className="topbar"><div><span className="eyebrow">SCHOOL MANAGEMENT</span><h1>Dashboard overview</h1></div><div className="profile"><span className="avatar">AD</span><span><b>Administrator</b><small>Super Admin</small></span></div></header>
        <div className="welcome"><div><span className="eyebrow light">WELCOME TO YOUR WORKSPACE</span><h2>One platform for your entire school.</h2><p>Manage students, academics, fees and communication from one place.</p></div><div className="welcome-icon">✦</div></div>
        <div className="section-heading" id="modules"><div><h2>Management modules</h2><p>Your school operations, organized.</p></div><span className="pill">Foundation phase</span></div>
        <div className="module-grid">{modules.map(({ title, detail, icon: Icon }) => <article className="module-card" key={title}><div className="module-icon"><Icon size={21} /></div><h3>{title}</h3><p>{detail}</p><span className="card-arrow">Explore module ↗</span></article>)}</div>
        <div className="setup-panel" id="setup"><div><span className="eyebrow">NEXT STEP</span><h2>Configure your school</h2><p>Start by adding school details, academic year, classes and user accounts.</p></div><span className="setup-number">01</span></div>
        <footer>School ERP · Built for schools in Nepal <span>Version 0.1 · Development preview</span></footer>
      </section>
    </main>
  );
}
