import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/analytics')({
  component: Analytics,
})

function Analytics() {
  return <h2>Analytics Page</h2>
}