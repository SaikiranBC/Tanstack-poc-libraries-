import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/reports/monthly')({
  component: MonthlyReports,
})

function MonthlyReports() {
  return <h2>Monthly Reports</h2>
}

// Each file inside the routes folder automatically becomes a route in TanStack Router.

// This improves scalability and keeps route organization modular for large applications.