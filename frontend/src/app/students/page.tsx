"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";

type Student = {
  id: number; admission_no: string; first_name: string; last_name?: string | null;
  class_name: string; section?: string | null; guardian_phone?: string | null; status: string;
};
type StudentPage = { data: Student[]; current_page: number; last_page: number; total: number };

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ admission_no: "", first_name: "", last_name: "", class_name: "", section: "", guardian_phone: "" });

  async function load() {
    try {
      const result = await apiRequest<StudentPage>(`/students?search=${encodeURIComponent(search)}`);
      setStudents(result.data);
      setError("");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to load students."); }
  }

  useEffect(() => { void load(); }, [search]);

  async function createStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await apiRequest("/students", { method: "POST", body: JSON.stringify(form) });
      setForm({ admission_no: "", first_name: "", last_name: "", class_name: "", section: "", guardian_phone: "" });
      setShowForm(false);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save student."); }
    finally { setBusy(false); }
  }

  function logout() {
    sessionStorage.removeItem("school_erp_token");
    sessionStorage.removeItem("school_erp_user");
    window.location.href = "/login";
  }

  return <main className="students-shell">
    <header className="students-top"><Link href="/" className="brand"><span className="brand-mark">S</span><span>School<span className="brand-light">ERP</span></span></Link><div><Link href="/">Dashboard</Link><button className="text-button" onClick={logout}>Sign out</button></div></header>
    <section className="students-content">
      <div className="students-heading"><div><span className="eyebrow">STUDENT MANAGEMENT</span><h1>Students</h1><p>Manage admissions and student records.</p></div><button className="primary-button compact" onClick={()=>setShowForm(!showForm)}>{showForm ? "Close form" : "+ Add student"}</button></div>
      {showForm && <form className="student-form" onSubmit={createStudent}><h2>New student admission</h2><div className="student-fields">
        <label>Admission number<input required value={form.admission_no} onChange={e=>setForm({...form,admission_no:e.target.value})}/></label>
        <label>First name<input required value={form.first_name} onChange={e=>setForm({...form,first_name:e.target.value})}/></label>
        <label>Last name<input value={form.last_name} onChange={e=>setForm({...form,last_name:e.target.value})}/></label>
        <label>Class<input required value={form.class_name} onChange={e=>setForm({...form,class_name:e.target.value})} placeholder="e.g. Grade 8"/></label>
        <label>Section<input value={form.section} onChange={e=>setForm({...form,section:e.target.value})}/></label>
        <label>Guardian phone<input value={form.guardian_phone} onChange={e=>setForm({...form,guardian_phone:e.target.value})}/></label>
      </div><button className="primary-button compact" disabled={busy}>{busy ? "Saving..." : "Save student"}</button></form>}
      <div className="student-toolbar"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, admission no. or guardian phone..."/><span>{students.length} shown</span></div>
      {error && <div className="form-error notice">{error} <Link href="/login">Sign in / check API settings</Link></div>}
      <div className="student-table-wrap"><table className="student-table"><thead><tr><th>Admission No.</th><th>Student name</th><th>Class</th><th>Guardian phone</th><th>Status</th></tr></thead><tbody>
        {students.map(student=><tr key={student.id}><td>{student.admission_no}</td><td><b>{student.first_name} {student.last_name || ""}</b></td><td>{student.class_name}{student.section ? ` - ${student.section}` : ""}</td><td>{student.guardian_phone || "—"}</td><td><span className="student-status">{student.status}</span></td></tr>)}
        {!students.length && !error && <tr><td colSpan={5} className="empty-row">No student records yet. Add your first student to get started.</td></tr>}
      </tbody></table></div>
    </section>
  </main>;
}
