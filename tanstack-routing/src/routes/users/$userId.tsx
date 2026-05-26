import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/users/$userId')({
  component: UserDetails,
})

function UserDetails() {
  // Dynamic Route: consume path parameter safely
  const { userId } = Route.useParams()

  return (
    <div>
      <h3>User Details</h3>
      <p style={{ padding: '10px', background: '#eef', borderRadius: '4px', border: '1px solid #ccd' }}>
        Currently viewing details for dynamic User ID: <strong>{userId}</strong>
      </p>
    </div>
  )
}