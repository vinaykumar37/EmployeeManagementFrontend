# Employee Management Frontend

React + Vite frontend starter for an existing Spring Boot / MySQL Employee Management backend.

## Run locally

1. Extract this ZIP.
2. Open the extracted `employee-management-frontend` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```bash
npm install
```

5. Copy `.env.example` to `.env` and set your backend API base URL.
6. Run:

```bash
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Important backend integration note

The frontend currently expects these endpoints relative to `VITE_API_BASE_URL`:

- `GET /employees`
- `POST /employees`
- `PUT /employees/{id}`
- `DELETE /employees/{id}`

Update `src/services/EmployeeService.js` to match your actual Spring Boot controller routes and employee field names. Your backend must allow requests from `http://localhost:5173` (CORS).

This starter includes a demo fallback when the API cannot be reached, so you can explore the UI. Demo changes stay in browser memory and are not saved to MySQL.
