import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/privacy')({
  component: Privacy,
})

function Privacy() {
  return (
    <div>
      <h3>Privacy Settings</h3>
      <p>Configure cookies, marketing consent, and data export settings here.</p>
    </div>
  )
}
