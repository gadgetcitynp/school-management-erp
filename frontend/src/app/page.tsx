import Link from "next/link";
import { BookOpen, CalendarDays, GraduationCap, IndianRupee, Users } from "lucide-react";

const modules = [
  { title: "Students", detail: "Admissions, profiles and guardians", icon: Users, href: "/students", active: true },
  { title: "Attendance", detail: "Daily attendance and reports", icon: CalendarDays, href: "#", active: false },
  { title: "Academics", detail: "Classes, subjects and lessons", icon: BookOpen, href: "#", active: false },
  { title: "Examinations", detail: "Marksheets, grading and results", icon: GraduationCap, href: "#", active: false },
  { title: "Fee Management", detail: "Invoices, collections and dues", icon: IndianRupee, href: "#", active: false }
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
        <div className="sidebar-bottom"><span className="status-dot" /> Development preview</div>
      </aside>
      <section className="content">
        <header className="topbar"><div><span className="eyebrow">SCHOOL MANAGEMENT</span><h1>Dashboard overview</h1></div><div className="profile"><Link className="primary-button compact" href="/login">Admin sign in</Link></div></header>
        <div className="welcome"><div><span className="eyebrow light">WELCOME TO YOUR WORKSPACE</span><h2>One platform for your entire school.</h2><p>Manage students, academics, fees and communication from one place.</p></div><div className="welcome-icon">✦</div></div>
        <div className="section-heading" id="modules"><div><h2>Management modules</h2><p>Your school operations, organized.</p></div><span className="pill">Foundation phase</span></div>
        <div className="module-grid">{modules.map(({ title, detail, icon: Icon, href, active }) => <article className="module-card" key={title}><div className="module-icon"><Icon size={21} /></div><h3>{title}</h3><p>{detail}</p>{active ? <Link className="card-arrow" href={href}>Open module ↗</Link> : <span className="card-arrow muted-link">Coming in next phase</span>}</article>)}</div>
        <div className="setup-panel" id="setup"><div><span className="eyebrow">NEXT STEP</span><h2>Configure your school</h2><p>Start by adding school details, academic year, classes and user accounts.</p></div><span className="setup-number">01</span></div>
        <footer>School ERP · Built for schools in Nepal <span>Version 0.2 · Development preview</span></footer>
      </section>
    </main>
  );
}
