// beforeLoad acts like route middleware in TanStack Router. 
// It executes before the route loads and is commonly used for authentication, 
// validation, and route redirection logic.
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw redirect({
      to: '/dashboard',
    })
  },
})
