import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/profile')({
  component: Profile,
})

function Profile() {
  return (
    <div>
      <h3>Profile Info</h3>
      <p>Manage your public display name, bio, and avatar settings here.</p>
    </div>
  )
}