import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/provider/')({
  component: RouteComponent,
})

export function RouteComponent() {
  return <Navigate to="/settings/provider/$providerId" params={{ providerId: 'openai' }} replace />
}
