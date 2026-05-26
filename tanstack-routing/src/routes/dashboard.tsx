import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div>
      <h2>Dashboard Page</h2>
      <p style={{ marginTop: '10px', color: '#666' }}>
        Welcome to the admin panel! Use the sidebar navigation on the left to explore the features.
      </p>
    </div>
  )
}
