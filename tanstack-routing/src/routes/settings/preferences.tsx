import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/preferences')({
  component: Preferences,
})

function Preferences() {
  return (
    <div>
      <h3>Preferences Settings</h3>
      <p>Configure local timezones, language parameters, and dark mode toggles.</p>
    </div>
  )
}
