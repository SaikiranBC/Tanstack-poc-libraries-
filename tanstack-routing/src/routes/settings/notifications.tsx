import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/notifications')({
  component: Notifications,
})

function Notifications() {
  return (
    <div>
      <h3>Notification Preferences</h3>
      <p>Decide which email, slack, and push notifications you want to receive.</p>
    </div>
  )
}