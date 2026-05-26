import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/team')({
  component: Team,
})

function Team() {
  return (
    <div>
      <h3>Team Management</h3>
      <p>Invite teammates and set dynamic workspace permission roles.</p>
    </div>
  )
}
