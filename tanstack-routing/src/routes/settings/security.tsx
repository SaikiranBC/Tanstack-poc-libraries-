import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/security')({
  component: Security,
})

function Security() {
  return (
    <div>
      <h3>Security Settings</h3>
      <p>Configure password changes, 2FA, and authorized device logs here.</p>
    </div>
  )
}