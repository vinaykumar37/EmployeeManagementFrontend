import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

// Temporary sample data makes the UI usable before your real API is connected.
// Replace the endpoint paths and field mapping after checking EmployeeController.java.
let demoEmployees = [
  { id: 1, firstName: 'Aarav', lastName: 'Sharma', email: 'aarav@example.com', department: 'Engineering', salary: 55000 },
  { id: 2, firstName: 'Priya', lastName: 'Reddy', email: 'priya@example.com', department: 'Human Resources', salary: 48000 },
  { id: 3, firstName: 'Kiran', lastName: 'Kumar', email: 'kiran@example.com', department: 'Finance', salary: 52000 },
]

let useDemo = false

export async function getEmployees() {
  if (!useDemo) {
    try {
      const response = await api.get('/employees')
      const data = Array.isArray(response.data) ? response.data : response.data.content || []
      return { data, demo: false }
    } catch (error) {
      useDemo = true
      console.warn('Employee API unavailable; using demo data.', error.message)
    }
  }
  return { data: demoEmployees, demo: true }
}

export async function addEmployee(employee) {
  if (!useDemo) {
    try { return await api.post('/employees', employee) }
    catch (error) { console.warn('Using demo mode for add:', error.message); useDemo = true }
  }
  const created = { ...employee, id: Date.now() }
  demoEmployees = [...demoEmployees, created]
  return { data: created }
}

export async function updateEmployee(id, employee) {
  if (!useDemo) {
    try { return await api.put(`/employees/${id}`, employee) }
    catch (error) { console.warn('Using demo mode for update:', error.message); useDemo = true }
  }
  demoEmployees = demoEmployees.map(e => String(e.id) === String(id) ? { ...employee, id: Number(id) } : e)
  return { data: employee }
}

export async function deleteEmployee(id) {
  if (!useDemo) {
    try { return await api.delete(`/employees/${id}`) }
    catch (error) { console.warn('Using demo mode for delete:', error.message); useDemo = true }
  }
  demoEmployees = demoEmployees.filter(e => String(e.id) !== String(id))
  return { data: true }
}
