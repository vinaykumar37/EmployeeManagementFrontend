import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { addEmployee, deleteEmployee, getEmployees, updateEmployee } from './services/EmployeeService'

const emptyEmployee = { firstName: '', lastName: '', email: '', department: '', salary: '' }

function Layout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">E</span><span>Employ<span className="brand-light">Hub</span></span></div>
        <p className="nav-label">WORKSPACE</p>
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>▦ <span>Dashboard</span></NavLink>
        <a className="nav-link" href="#employees" onClick={(e) => { if (location.pathname !== '/') { e.preventDefault(); location.href = '/' } }}>♙ <span>Employees</span></a>
        <div className="sidebar-bottom"><div className="avatar">A</div><div><strong>Admin</strong><small>Administrator</small></div></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div><span className="eyebrow">WORKSPACE / PEOPLE</span><h2>Employee Management</h2></div><div className="top-actions"><span className="status-dot"></span><span>Management Portal</span></div></header>
        {children}
        <footer>Employee Management Portal <span>React · Spring Boot · MySQL</span></footer>
      </main>
    </div>
  )
}

function EmployeeForm({ initialValue, onSave, submitLabel }) {
  const [form, setForm] = useState(initialValue || emptyEmployee)
  const [error, setError] = useState('')
  useEffect(() => setForm(initialValue || emptyEmployee), [initialValue])
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  function submit(e) {
    e.preventDefault()
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      setError('First name, last name and email are required.')
      return
    }
    setError('')
    onSave({ ...form, salary: form.salary === '' ? '' : Number(form.salary) })
  }
  return <form className="form-card" onSubmit={submit}>
    <div className="form-grid">
      <label>First name<input name="firstName" value={form.firstName} onChange={change} placeholder="e.g. Rahul" /></label>
      <label>Last name<input name="lastName" value={form.lastName} onChange={change} placeholder="e.g. Kumar" /></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="name@company.com" /></label>
      <label>Department<input name="department" value={form.department} onChange={change} placeholder="e.g. Engineering" /></label>
      <label>Salary<input type="number" min="0" name="salary" value={form.salary} onChange={change} placeholder="e.g. 45000" /></label>
    </div>
    {error && <p className="error">{error}</p>}
    <div className="form-actions"><Link className="button secondary" to="/">Cancel</Link><button className="button primary" type="submit">{submitLabel}</button></div>
  </form>
}

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  async function refresh() {
    setLoading(true)
    const result = await getEmployees()
    setEmployees(result.data)
    setNotice(result.demo ? 'Showing sample employees. Connect your backend API to load database records.' : '')
    setLoading(false)
  }
  useEffect(() => { refresh() }, [])

  async function remove(id) {
    if (!window.confirm('Delete this employee?')) return
    await deleteEmployee(id)
    refresh()
  }
  const filtered = useMemo(() => employees.filter(emp =>
    `${emp.firstName || ''} ${emp.lastName || ''} ${emp.email || ''} ${emp.department || ''}`.toLowerCase().includes(search.toLowerCase())
  ), [employees, search])

  return <section className="content" id="employees">
    <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1><p className="muted">Manage your people and employee records.</p></div><button className="button primary" onClick={() => navigate('/add')}>＋ Add employee</button></div>
    {notice && <div className="notice">ⓘ {notice}</div>}
    <div className="stats-grid">
      <div className="stat-card"><span className="stat-icon purple">♙</span><div><small>Total employees</small><strong>{employees.length}</strong></div></div>
      <div className="stat-card"><span className="stat-icon green">▤</span><div><small>Departments</small><strong>{new Set(employees.map(e => e.department).filter(Boolean)).size}</strong></div></div>
      <div className="stat-card"><span className="stat-icon orange">✉</span><div><small>Employee records</small><strong>{employees.length}</strong></div></div>
    </div>
    <div className="table-card">
      <div className="table-heading"><div><h3>All employees</h3><p className="muted">A list of people in your organization</p></div><input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employees..." /></div>
      {loading ? <div className="empty-state">Loading employees...</div> : filtered.length === 0 ? <div className="empty-state">No employees found. Add your first employee.</div> :
        <div className="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>EMAIL</th><th>DEPARTMENT</th><th>SALARY</th><th>ACTIONS</th></tr></thead><tbody>
          {filtered.map((emp, i) => <tr key={emp.id ?? i}><td><div className="person"><span className="person-avatar">{(emp.firstName || '?')[0]}{(emp.lastName || '')[0]}</span><strong>{emp.firstName} {emp.lastName}</strong></div></td><td>{emp.email}</td><td><span className="dept-pill">{emp.department || '—'}</span></td><td>{emp.salary === '' || emp.salary == null ? '—' : `₹${Number(emp.salary).toLocaleString('en-IN')}`}</td><td><div className="actions"><button onClick={() => navigate(`/edit/${emp.id}`)} className="text-button">Edit</button><button onClick={() => remove(emp.id)} className="text-button danger">Delete</button></div></td></tr>)}
        </tbody></table></div>}
    </div>
  </section>
}

function AddEmployee() {
  const navigate = useNavigate()
  async function save(employee) { await addEmployee(employee); navigate('/') }
  return <section className="content narrow"><div className="page-heading"><div><p className="eyebrow">EMPLOYEES</p><h1>Add employee</h1><p className="muted">Enter the employee's details below.</p></div></div><EmployeeForm onSave={save} submitLabel="Save employee" /></section>
}

function EditEmployee() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState(null)
  useEffect(() => { getEmployees().then(({ data }) => setEmployee(data.find(e => String(e.id) === id) || null)) }, [id])
  async function save(updated) { await updateEmployee(id, updated); navigate('/') }
  if (!employee) return <section className="content"><p>Employee not found in the current list. Return to the dashboard and try again.</p><Link to="/" className="button secondary">Back</Link></section>
  return <section className="content narrow"><div className="page-heading"><div><p className="eyebrow">EMPLOYEES</p><h1>Edit employee</h1><p className="muted">Update employee information.</p></div></div><EmployeeForm initialValue={employee} onSave={save} submitLabel="Update employee" /></section>
}

export default function App() {
  return <Layout><Routes><Route path="/" element={<Dashboard />} /><Route path="/add" element={<AddEmployee />} /><Route path="/edit/:id" element={<EditEmployee />} /></Routes></Layout>
}
