import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/account')({
  component: Account,
})

function Account() {
  return (
    <div>
      <h3>Account Settings</h3>
      <p>Configure company details and main contact emails here.</p>
    </div>
  )
}
