import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/advanced')({
  component: Advanced,
})

function Advanced() {
  return (
    <div>
      <h3>Advanced Config</h3>
      <p>Configure API tokens, webhook trigger URLs, and raw metadata configuration options.</p>
    </div>
  )
}
