import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/teams')({
  component: Teams,
})

function Teams() {
  return <h2>Teams Page</h2>
}