import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/billing')({
  component: Billing,
})

function Billing() {
  return (
    <div>
      <h3>Billing & Subscriptions</h3>
      <p>Manage plans, update payment cards, and view payment history.</p>
    </div>
  )
}
