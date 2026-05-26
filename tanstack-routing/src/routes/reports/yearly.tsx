import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/reports/yearly')({
  component: YearlyReports,
})

function YearlyReports() {
  return <h2>Yearly Reports</h2>
}