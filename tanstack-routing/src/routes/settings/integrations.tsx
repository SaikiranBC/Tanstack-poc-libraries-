import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/integrations')({
  component: Integrations,
})

function Integrations() {
  return (
    <div>
      <h3>App Integrations</h3>
      <p>Connect your account to Slack, GitHub, or Jira integration hooks.</p>
    </div>
  )
}
